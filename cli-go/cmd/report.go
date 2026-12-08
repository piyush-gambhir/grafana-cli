package cmd

import (
	"errors"
	"fmt"
	"regexp"
	"slices"
	"sort"
	"strings"
	"time"

	"github.com/spf13/cobra"
	"github.com/spf13/pflag"

	"github.com/piyush-gambhir/grafana-cli/cli-go/internal/build"
	"github.com/piyush-gambhir/grafana-cli/cli-go/internal/config"
	"github.com/piyush-gambhir/grafana-cli/cli-go/internal/output"
	"github.com/piyush-gambhir/grafana-cli/cli-go/internal/report"
)

// reportRepo receives bug reports.
const reportRepo = "piyush-gambhir/grafana-cli"

// recentFailure is how old the last failure may be and still be attached by default.
const recentFailure = 15 * time.Minute

// reportAllowedHosts are public hosts that are the same for every user, so
// they can stay in reports. Grafana is self-hosted (and Grafana Cloud stacks
// are <stack>.grafana.net): every server host is private, and subdomains of an
// allowed host are kept too. The CLI never calls grafana.com APIs.
var reportAllowedHosts = []string{"github.com"}

func reportConfig() report.Config {
	return report.Config{
		App:          "grafana",
		Repo:         reportRepo,
		Dir:          config.ConfigDir(),
		Version:      build.Version,
		Commit:       build.Commit,
		Auth:         reportAuthType(),
		AllowedHosts: reportAllowedHosts,
	}
}

// reportAuthType names the auth method in use (never a credential): a bearer
// token (API key or service account token) wins over basic auth.
func reportAuthType() string {
	var profile *config.Profile
	if cfg, err := config.Load(); err == nil {
		name := flagProfile
		if name == "" {
			name = cfg.CurrentProfile
		}
		if p, ok := cfg.Profiles[name]; ok {
			profile = &p
		}
	}
	rc := config.Resolve(flagURL, flagToken, flagUsername, flagPassword, flagOrgID, profile, config.Defaults{})
	switch {
	case rc.Token != "":
		return "token"
	case rc.Username != "" && rc.Password != "":
		return "basic"
	}
	return ""
}

func newReportBugCmd() *cobra.Command {
	var title, desc string
	var noLast, last, dryRun bool
	c := &cobra.Command{
		Use:     "report-bug",
		Aliases: []string{"bug", "report"},
		Short:   "Report a bug in this CLI to its maintainers (scrubbed GitHub issue)",
		Long: `Report a bug in this CLI as a GitHub issue on ` + reportRepo + `.

Use it when the CLI itself misbehaves: a crash, wrong or missing output, a
confusing error, a flag that does not work, or a missing feature you needed.
Not for login problems, typos, permission errors or Grafana outages.

The last failed grafana command (if it failed in the last 15 minutes) is
attached automatically. Everything is scrubbed before it leaves your machine:
the command keeps only its words and flag names, and the values you passed,
tokens, emails, URLs, hosts, IPs, ids, issue keys and quoted text are removed
from the error and from your title and description. The report includes the
CLI version, OS and auth method, never your server, dashboards or account.

Filed with the GitHub CLI (gh) when it is installed and signed in; an open
report with the same title gets a comment instead of a duplicate. Without gh,
a prefilled link to open the issue is printed. At most 5 reports a day.`,
		Example: `  grafana report-bug -t "dashboard export drops panel links" -d "Exported a dashboard with -o json; panel links were missing"
  grafana report-bug -t "crash on alert rule list" --dry-run`,
		Args: cobra.NoArgs,
		RunE: func(cmd *cobra.Command, args []string) error {
			rc := reportConfig()
			r := report.Report{Title: title, Description: desc}
			if !noLast {
				f, err := report.LastFailure(rc)
				switch {
				case err == nil && (last || failedRecently(f.At)):
					r.Failure = f
				case last:
					return err
				}
			}
			machine := OutputFormat == "json" || OutputFormat == "yaml"
			out := cmd.OutOrStdout()
			if dryRun {
				t, body := report.Preview(rc, r)
				if machine {
					return output.Print(out, OutputFormat, map[string]any{"title": t, "body": body, "repo": rc.Repo}, nil)
				}
				fmt.Fprintf(out, "Title: %s\n\n%s", t, body)
				return nil
			}
			res, err := report.Submit(rc, r)
			if err != nil {
				return err
			}
			if !flagQuiet {
				errOut := cmd.ErrOrStderr()
				switch res.Action {
				case "created":
					fmt.Fprintf(errOut, "Filed %s\n", res.URL)
				case "commented":
					fmt.Fprintf(errOut, "An open report has the same title; added this occurrence to %s\n", res.URL)
				default:
					fmt.Fprintln(errOut, "GitHub CLI (gh) is not available or not signed in. Open this link to file the report:")
				}
			}
			if machine {
				return output.Print(out, OutputFormat, res, nil)
			}
			fmt.Fprintln(out, res.URL)
			return nil
		},
	}
	c.Flags().StringVarP(&title, "title", "t", "", "One line: what broke (required)")
	c.Flags().StringVarP(&desc, "description", "d", "", "What you ran, what you expected, what happened instead")
	c.Flags().BoolVar(&last, "last", false, "Attach the last failed command even if it is older than 15 minutes")
	c.Flags().BoolVar(&noLast, "no-last", false, "Do not attach the last failed command")
	c.Flags().BoolVar(&dryRun, "dry-run", false, "Show the report without filing it")
	c.MarkFlagsMutuallyExclusive("last", "no-last")
	return c
}

func failedRecently(at string) bool {
	t, err := time.Parse(time.RFC3339, at)
	return err == nil && time.Since(t) < recentFailure
}

// maskedCommandLine renders args with every value replaced, for bug reports.
func maskedCommandLine(root *cobra.Command, args []string) string {
	cur := root
	isCommand := func(word string, _ int) bool {
		if sub := subcommand(cur, word); sub != nil {
			cur = sub
			return true
		}
		return false
	}
	takesValue := func(name string) bool {
		for c := cur; c != nil; c = c.Parent() {
			for _, fs := range []*pflag.FlagSet{c.Flags(), c.PersistentFlags()} {
				var f *pflag.Flag
				if len(name) == 1 {
					f = fs.ShorthandLookup(name)
				} else {
					f = fs.Lookup(name)
				}
				if f != nil {
					return f.NoOptDefVal == ""
				}
			}
		}
		return false
	}
	return report.MaskArgs("grafana", args, isCommand, takesValue)
}

// recordFailure keeps a scrubbed copy of a failed command for report-bug.
func recordFailure(root *cobra.Command, args []string, err error) {
	if err == nil || len(args) > 0 && (args[0] == "report-bug" || args[0] == "bug" || args[0] == "report") {
		return
	}
	report.RecordFailure(reportConfig(), maskedCommandLine(root, args), errors.New(scrubArgValues(root, args, err.Error())))
}

// scrubArgValues removes the values the user passed (dashboard and folder
// names, UIDs, URLs, ...) from an error message: the API echoes them back, and names of private
// resources would otherwise survive report.Scrub.
func scrubArgValues(root *cobra.Command, args []string, msg string) string {
	cur := root
	var vals []string
	for _, a := range args {
		if strings.HasPrefix(a, "-") && len(a) > 1 {
			if _, v, ok := strings.Cut(a, "="); ok {
				vals = append(vals, v)
			}
			continue
		}
		if sub := subcommand(cur, a); sub != nil {
			cur = sub
			continue
		}
		vals = append(vals, a)
	}
	var cands []string
	for _, v := range vals {
		cands = append(cands, v)
		cands = append(cands, strings.FieldsFunc(v, func(r rune) bool { return r == '/' || r == ':' || r == ',' })...)
	}
	sort.Slice(cands, func(i, j int) bool { return len(cands[i]) > len(cands[j]) })
	for _, v := range cands {
		if len(v) < 3 || strings.Trim(v, "0123456789") == "" || slices.Contains([]string{"json", "yaml", "table", "true", "false"}, strings.ToLower(v)) {
			continue
		}
		re := regexp.MustCompile(`(^|[^\w.-])` + regexp.QuoteMeta(v) + `($|[^\w.-])`)
		// twice: adjacent matches share a separator. \x00 cannot match a later value.
		msg = re.ReplaceAllString(re.ReplaceAllString(msg, "${1}\x00${2}"), "${1}\x00${2}")
	}
	return strings.ReplaceAll(msg, "\x00", "<value>")
}

func subcommand(c *cobra.Command, word string) *cobra.Command {
	for _, sub := range c.Commands() {
		if sub.Name() == word || slices.Contains(sub.Aliases, word) {
			return sub
		}
	}
	return nil
}

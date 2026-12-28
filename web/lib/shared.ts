import { site } from './site';

const [user, repo] = site.repo.split('/');

export const siteUrl = `https://projects.piyushgambhir.com/${repo}`;
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

const codeOrRootLink =
  /(?<![\\`])(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)|(?:\]\(<?|href="|^[ \t]*\[(?!\^)[^\]\n]+\]:[ \t]*<?)(?=\/(?!\/))/gm;

export function absoluteLinks(markdown: string): string {
  return markdown.replace(codeOrRootLink, (match, ticks?: string) => (ticks ? match : match + siteUrl));
}

export function sourcePath(pagePath: string): string {
  return `web/content/docs/${pagePath}`;
}

export const gitConfig = { user, repo, branch: 'main' };

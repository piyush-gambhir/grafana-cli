import { cn } from '@/lib/utils';

const label = 'flex justify-between gap-3 px-1 text-sm text-soft';

export function Scene({ session }: { session: number }) {
  return (
    <div className="@container flex h-full flex-col gap-3">
      {session === 0 ? <Restored /> : session === 1 ? <Errors /> : <Rules />}
    </div>
  );
}

const versions = [
  { version: 12, by: 'leo.park', message: 'Remove latency panel', live: false },
  { version: 11, by: 'maya.chen', message: 'Add payment timeouts', live: true },
];

/** The checkout dashboard with its missing panel back, above the two versions it moved between. */
function Restored() {
  return (
    <>
      <p className={label}>
        <span>Checkout dashboard</span>
        <span>Version 11, restored</span>
      </p>
      <div className="flex flex-1 flex-col rounded-lg bg-accent p-4 text-on-accent">
        <h5 className="text-lg font-semibold leading-tight">The latency panel is back</h5>
        <svg
          viewBox="0 0 400 130"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="mt-4 min-h-28 w-full flex-1"
        >
          <path
            d="M0 100 40 88 80 96 120 58 160 78 200 34 240 62 280 46 320 72 360 26 400 44V130H0Z"
            fill="currentColor"
            opacity="0.18"
          />
          <path
            d="M0 100 40 88 80 96 120 58 160 78 200 34 240 62 280 46 320 72 360 26 400 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <ol className="grid gap-1.5">
        {versions.map(({ version, by, message, live }) => (
          <li key={version} className="flex items-center gap-3 rounded-lg bg-page p-2.5">
            <span
              className={cn(
                'grid size-10 shrink-0 place-items-center rounded-md font-semibold',
                live ? 'bg-accent text-on-accent' : 'bg-lift text-soft',
              )}
            >
              {version}
            </span>
            <span className="min-w-0 text-[0.9375rem] leading-snug">
              <span className={cn('block', !live && 'text-soft line-through')}>{message}</span>
              <span className="block text-sm text-soft">{by}</span>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

const causes = [
  { cause: 'Payment timed out', orders: [10482, 10479, 10466] },
  { cause: 'Coupon expired', orders: [10471] },
  { cause: 'Address missing postcode', orders: [10458] },
];

/** Five log lines, sorted by what went wrong. */
function Errors() {
  return (
    <>
      <p className={label}>
        <span>Checkout errors</span>
        <span>Last 30 minutes</span>
      </p>
      <ul className="grid flex-1 grid-rows-[1.5fr_1fr_1fr] gap-2">
        {causes.map(({ cause, orders }, index) => (
          <li
            key={cause}
            className={cn(
              'grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-2 rounded-lg p-3',
              index === 0 ? 'bg-accent text-on-accent' : 'bg-page',
            )}
          >
            <span className="text-center text-5xl font-semibold leading-none tracking-[-0.05em]">
              {orders.length}
            </span>
            <span>
              <span className="block font-semibold leading-snug">{cause}</span>
              <span className="mt-1.5 flex flex-wrap gap-1.5 text-[0.8125rem]">
                {orders.map((order) => (
                  <span
                    key={order}
                    className={cn(
                      'rounded-md px-2 py-0.5',
                      index === 0 ? 'bg-page text-ink' : 'bg-lift',
                    )}
                  >
                    Order {order}
                  </span>
                ))}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

const rules = [
  { title: 'Checkout error rate above 2%', limit: '2%', wait: '5m', from: 190, to: 270 },
  { title: 'Payments slower than 1s', limit: '1s', wait: '10m', from: 150, to: 310 },
];

/** What each rule waits for: the line has to stay over the limit for the whole wait. */
function Rules() {
  return (
    <>
      <p className={label}>
        <span>Rule group: checkout</span>
        <span>When each one fires</span>
      </p>
      {rules.map(({ title, limit, wait, from, to }) => (
        <div key={title} className="flex flex-1 flex-col justify-center rounded-lg bg-page p-4">
          <h5 className="font-semibold leading-snug">{title}</h5>
          <svg viewBox="0 0 400 104" aria-hidden="true" className="mt-2 w-full">
            <rect x={from} y="8" width={to - from} height="84" rx="6" className="fill-accent" />
            <path
              d={`M34 78 70 70 100 76 ${from - 20} 62 ${from} 50 ${from + 24} 30 ${(from + to) / 2} 36 ${to} 26`}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M${from} 50 ${from + 24} 30 ${(from + to) / 2} 36 ${to} 26`}
              fill="none"
              stroke="var(--on-accent)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M34 50H400" stroke="var(--stop)" strokeWidth="2.5" strokeDasharray="7 6" />
            <text x="0" y="55.5" fontSize="16" fontWeight="600" fill="var(--stop)">
              {limit}
            </text>
            <text
              x={(from + to) / 2}
              y="80"
              fontSize="18"
              fontWeight="650"
              textAnchor="middle"
              fill="var(--on-accent)"
            >
              {wait}
            </text>
            <circle cx={to} cy="26" r="11" fill="var(--stop-fill)" />
            <text x={to + 20} y="32" fontSize="17" fontWeight="600" fill="var(--ink)">
              Fires
            </text>
          </svg>
        </div>
      ))}
    </>
  );
}

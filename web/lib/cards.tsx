import {
  ACCENT,
  BAD,
  type CardData,
  DEEP,
  DEEPER,
  FOG,
  HIGHLIGHT,
  INK,
  Line,
  R,
  SOFT,
  T,
} from '@/components/card-kit';

const SKY = '#8ed3ff';

/** Minutes past nine, from the log lines in demo.json. The three payment timeouts are red. */
const errors = [
  { at: 19, payment: false },
  { at: 27, payment: true },
  { at: 33, payment: false },
  { at: 38, payment: true },
  { at: 41, payment: true },
];
const minute = (at: number) => 24 + (at - 15) * 5.07;

const dashboards = [
  { title: 'Checkout overview', folder: 'Shop', d: 'M0 16 6 12 12 14 18 5 24 9 30 2' },
  { title: 'Host health', folder: 'Platform', d: 'M0 8H8L12 1 17 16 21 8H30' },
  { title: 'Order pipeline', folder: 'Shop', d: 'M3 17V10M11 17V3M19 17V7M27 17V1' },
  { title: 'Payments', folder: 'Shop', d: 'M0 4 6 5 12 3 18 13 24 11 30 16' },
];

/** Checkout, as Grafana sees it. Each card shows only what its command prints, with the facts of demo.json. */
export const cards: CardData[] = [
  {
    command: 'grafana dashboard versions checkout --limit 2',
    fill: '#ffffff',
    face: (
      <>
        <T y={38} size={21} weight={650}>
          Who changed it?
        </T>
        <Line d="M38 84V160" width={4} />
        {[
          { version: 12, by: 'leo.park', message: ['Remove', 'latency panel'], fill: BAD, ink: '#ffffff' },
          { version: 11, by: 'maya.chen', message: ['Add payment', 'timeouts'], fill: HIGHLIGHT, ink: INK },
        ].map(({ version, by, message, fill, ink }, index) => (
          <g key={version}>
            <circle cx="38" cy={84 + index * 76} r="23" style={{ fill }} />
            <T x={version === 12 ? 26 : 28} y={91 + index * 76} size={21} weight={650} fill={ink}>
              {version}
            </T>
            <T y={76 + index * 76} size={15} weight={600}>
              <tspan x={74}>{message[0]}</tspan>
              <tspan x={74} dy={17}>
                {message[1]}
              </tspan>
            </T>
            <T x={74} y={110 + index * 76} size={11.5} fill={SOFT}>
              {by}
            </T>
          </g>
        ))}
      </>
    ),
  },
  {
    command: 'grafana dashboard restore checkout 11',
    fill: HIGHLIGHT,
    face: (
      <>
        <T y={34} size={13} weight={600}>
          Dashboard “checkout”
        </T>
        <T x={8} y={152} size={136} weight={650}>
          11
        </T>
        <Line d="M133 132H157a21 21 0 0 0 0-42H132M147 75l-16 15 16 15" width={8} />
        <R x={12} y={172} w={176} h={34} r={8} fill={INK} />
        <T x={24} y={193.5} size={13} weight={600} fill="#ffffff">
          Restored to version 11
        </T>
      </>
    ),
  },
  {
    command: `grafana datasource query loki --expr '{app="checkout"} |= "error"' --last 30m`,
    fill: SKY,
    face: (
      <>
        <T x={12} y={86} size={92} weight={650}>
          5
        </T>
        <T y={52} size={21} weight={650}>
          <tspan x={76}>checkout</tspan>
          <tspan x={76} dy={23}>
            errors
          </tspan>
        </T>
        <R x={12} y={104} w={176} h={102} r={10} fill={INK} />
        <Line d="M24 162H176" color={FOG} width={1.5} />
        {errors.map(({ at, payment }) => (
          <g key={at}>
            <Line
              d={`M${minute(at)} 162V${payment ? 124 : 142}`}
              width={9}
              color={payment ? '#ff8a70' : '#ffffff'}
            />
          </g>
        ))}
        <T x={24} y={178} size={10.5} fill={FOG}>
          09:15
        </T>
        <T x={176} y={178} size={10.5} fill={FOG} end>
          09:45
        </T>
        <circle cx="28" cy="192.5" r="4" style={{ fill: '#ff8a70' }} />
        <T x={37} y={196.5} size={11.5} weight={600} fill="#ffffff">
          3 are payment timeouts
        </T>
      </>
    ),
  },
  {
    command: 'grafana alert rule list --group checkout',
    fill: ACCENT,
    face: (
      <>
        <path
          d="M100 14c-19 0-31 14-31 33 0 20-5 28-13 36h88c-8-8-13-16-13-36 0-19-12-33-31-33Z"
          style={{ fill: INK }}
        />
        <circle cx="100" cy="14" r="6" style={{ fill: INK }} />
        <path d="M87 88a13 13 0 0 0 26 0Z" style={{ fill: INK }} />
        <Line d="M46 28q-10 14-6 32M154 28q10 14 6 32" width={5} />
        {[
          ['Checkout error rate', 'above 2%', '5m'],
          ['Payments slower', 'than 1s', '10m'],
        ].map(([first, second, wait], index) => (
          <g key={first}>
            <R x={12} y={110 + index * 50} w={176} h={46} r={9} fill="#ffffff" />
            <T y={129 + index * 50} size={12.5} weight={600}>
              <tspan x={24}>{first}</tspan>
              <tspan x={24} dy={15}>
                {second}
              </tspan>
            </T>
            <T x={177} y={140 + index * 50} size={20} weight={650} fill={BAD} end>
              {wait}
            </T>
          </g>
        ))}
      </>
    ),
  },
  {
    command: 'grafana dashboard list --tag production',
    fill: DEEP,
    dark: true,
    face: (
      <>
        <T y={36} size={20} weight={650} fill="#ffffff">
          In production
        </T>
        {dashboards.map(({ title, folder, d }, index) => (
          <g key={title}>
            <R x={12} y={51 + index * 40} w={176} h={36} r={8} fill={DEEPER} />
            <R x={18} y={57 + index * 40} w={38} h={24} r={5} fill={index % 2 ? HIGHLIGHT : ACCENT} />
            <g transform={`translate(22 ${60 + index * 40})`}>
              <Line d={d} width={2.6} />
            </g>
            <T x={66} y={67 + index * 40} size={12} weight={600} fill="#ffffff">
              {title}
            </T>
            <T x={66} y={80 + index * 40} size={10.5} fill={FOG}>
              {folder}
            </T>
          </g>
        ))}
      </>
    ),
  },
];

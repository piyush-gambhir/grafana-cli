import {
  ACCENT,
  BAD,
  Command,
  Cross,
  FAINT,
  FOG,
  GOOD,
  INK,
  Line,
  NIGHT,
  PANEL,
  Pill,
  R,
  SOFT,
  SUN,
  Sheet,
  T,
} from '@/components/card-kit';

const latency = [
  { name: 'p99', color: '#ff7a62', d: 'M34 98 50 92 66 96 82 78 98 84 114 58 130 72 146 66 162 82 184 76' },
  { name: 'p95', color: SUN, d: 'M34 124 50 120 66 122 82 112 98 116 114 100 130 108 146 104 162 114 184 110' },
  { name: 'p50', color: '#5dc879', d: 'M34 146 50 144 66 146 82 141 98 143 114 138 130 141 146 139 162 143 184 141' },
];
const versions = [
  { n: 13, note: 'Restored version 11', live: true },
  { n: 12, note: 'Removed latency panel' },
  { n: 11, note: 'Added payment time' },
  { n: 10, note: 'New colours' },
];
const heat = [
  '001234321100',
  '012345432110',
  '123456543211',
  '012355432100',
  '001233321000',
  '000112110000',
];
const heatColors = ['#2b2e35', '#4a3326', '#7d4a23', '#b8651f', '#ef8d2c', '#ffc163', '#fff0c9'];

/** What Grafana looks like on a busy afternoon. */
export const cards = [
  <Sheet key="latency" fill={NIGHT}>
    <T y={30} size={14} weight={600} fill="#ffffff">
      Checkout latency
    </T>
    {['1s', '750', '500', '250'].map((label, index) => (
      <g key={label}>
        <T x={28} y={60.5 + index * 30} size={6.5} fill={FOG} end>
          {label}
        </T>
        <Line d={`M34 ${58 + index * 30}H184`} color={PANEL} />
      </g>
    ))}
    {latency.map(({ name, color, d }, index) => (
      <g key={name}>
        <Line d={d} color={color} width={2.2} />
        <R x={16 + index * 44} y={176} w={12} h={4} r={2} fill={color} />
        <T x={32 + index * 44} y={181} size={8} fill="#ffffff">
          {name}
        </T>
      </g>
    ))}
    <T y={204} size={8} fill={FOG}>
      Last 30 minutes
    </T>
    <Command fill={FOG}>grafana datasource query</Command>
  </Sheet>,
  <Sheet key="versions">
    <T y={30} size={14} weight={600}>
      Version history
    </T>
    <T y={44} size={8} fill={SOFT}>
      Checkout dashboard
    </T>
    <Line d="M27 72V190" width={2} />
    {versions.map(({ n, note, live }, index) => (
      <g key={n}>
        <circle cx="27" cy={72 + index * 39} r="11" style={{ fill: live ? ACCENT : FAINT }} />
        <T x={27} y={75 + index * 39} size={8} weight={600} middle>
          {n}
        </T>
        <T x={46} y={70 + index * 39} size={9} weight={600}>
          {note}
        </T>
        <T x={46} y={81 + index * 39} size={7} fill={SOFT}>
          {['Just now', 'Today, 09:14', 'Yesterday', '12 December'][index]}
        </T>
      </g>
    ))}
    <Command>grafana dashboard restore</Command>
  </Sheet>,
  <Sheet key="orders" fill="#f7a04a">
    <T y={32} size={13} weight={600}>
      Orders an hour
    </T>
    <T y={96} size={58} weight={600}>
      1,284
    </T>
    <T y={116} size={9.5} weight={500}>
      12% more than last Friday
    </T>
    <path
      d="M0 196 20 188 40 192 60 172 80 178 100 154 120 164 140 146 160 152 180 134 200 140V272H0Z"
      style={{ fill: '#d96f16' }}
    />
    <Line d="M0 196 20 188 40 192 60 172 80 178 100 154 120 164 140 146 160 152 180 134 200 140" color={INK} width={3} />
    <circle cx="180" cy="134" r="5" style={{ fill: '#ffffff', stroke: INK, strokeWidth: 3 }} />
    <Command fill={INK}>grafana dashboard get checkout</Command>
  </Sheet>,
  <Sheet key="alert">
    <R w={200} h={64} fill={BAD} />
    <circle cx="32" cy="32" r="13" style={{ fill: '#ffffff' }} />
    <Cross x={32} y={32} s={1.3} color={BAD} />
    <T x={54} y={30} size={14} weight={600} fill="#ffffff">
      Firing
    </T>
    <T x={54} y={43} size={8.5} fill="#ffffff">
      for 6 minutes
    </T>
    <T y={90} size={15} weight={600}>
      Checkout error rate
    </T>
    <T y={104} size={8.5} fill={SOFT}>
      Above 2% for 5 minutes
    </T>
    <Line d="M16 150H184" color={BAD} width={1.4} dash="4 4" />
    <Line d="M16 176 34 172 52 177 70 168 88 170 106 156 124 136 142 128 160 134 184 122" width={2.6} color={INK} />
    <T y={204} size={8} fill={SOFT}>
      Sent to on-call
    </T>
    <Command>grafana alert rule list</Command>
  </Sheet>,
  <Sheet key="gauge" fill={NIGHT}>
    <T y={30} size={14} weight={600} fill="#ffffff">
      Database CPU
    </T>
    <Line d="M36 138A64 64 0 0 1 164 138" color={PANEL} width={20} />
    <Line d="M36 138A64 64 0 0 1 119.8 77.1" color="#5dc879" width={20} />
    <Line d="M27 122A77 77 0 0 1 141 68" color="transparent" />
    <T x={100} y={134} size={38} weight={600} fill="#ffffff" middle>
      63%
    </T>
    <T x={36} y={164} size={7.5} fill={FOG} middle>
      0
    </T>
    <T x={164} y={164} size={7.5} fill={FOG} middle>
      100
    </T>
    {['db-1', 'db-2', 'db-3'].map((name, index) => (
      <g key={name}>
        <T y={190 + index * 17} size={8.5} fill="#ffffff">
          {name}
        </T>
        <R x={46} y={184.5 + index * 17} w={138} h={6} r={3} fill={PANEL} />
        <R x={46} y={184.5 + index * 17} w={[87, 61, 74][index]} h={6} r={3} fill="#5dc879" />
      </g>
    ))}
    <Command fill={FOG}>grafana datasource query</Command>
  </Sheet>,
  <Sheet key="heatmap" fill="#fff4e3">
    <T y={30} size={14} weight={600}>
      When it gets busy
    </T>
    <T y={44} size={8} fill={SOFT}>
      Requests by hour, this week
    </T>
    <R x={12} y={58} w={176} h={118} r={8} fill={NIGHT} />
    {heat.map((row, y) =>
      [...row].map((level, x) => (
        <R
          key={`${x}-${y}`}
          x={19 + x * 13.6}
          y={65 + y * 17.6}
          w={12}
          h={16}
          r={2}
          fill={heatColors[Number(level)]}
        />
      )),
    )}
    {['06:00', '12:00', '18:00'].map((hour, index) => (
      <T key={hour} x={36 + index * 60} y={189} size={7.5} fill={SOFT} middle>
        {hour}
      </T>
    ))}
    <Pill x={16} y={202} w={64} fill={GOOD}>
      No alerts
    </Pill>
    <Command>grafana dashboard list</Command>
  </Sheet>,
];

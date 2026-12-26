import { Badge, Box, Canvas, Draw, Grow, Move, type SceneProps, Text, View } from '@/components/scene-kit';

const errors = [
  { kind: 0, order: 10482 },
  { kind: 0, order: 10479 },
  { kind: 1, order: 10471 },
  { kind: 0, order: 10466 },
  { kind: 2, order: 10458 },
];
const kinds = ['Payment timed out', 'Coupon expired', 'No postcode'];
const orders = 'M0 46 22 40 44 43 66 28 88 32 110 18 132 24 154 10 176 14';
const latency = 'M0 38 22 34 44 40 66 30 88 34 110 12 132 26 154 30 176 27';

/** A dashboard: a lost panel comes back, errors sort themselves, alerts draw their limits. */
export function Scene({ session, step }: SceneProps) {
  const restored = step >= 2;
  return (
    <Canvas>
      <View on={session === 0}>
        <Text x={20} y={34} size={18} bold>
          Checkout
        </Text>
        <Move show={!restored}>
          <Box x={376} y={14} w={84} h={30} r={15} fill="raised" />
          <Text x={418} y={34} anchor="middle" color="soft">
            version 12
          </Text>
        </Move>
        <Move show={restored}>
          <Box x={376} y={14} w={84} h={30} r={15} fill="accent" />
          <text x={418} y={34} fontSize="14" fontWeight="600" textAnchor="middle" fill="#17191c">
            version 11
          </text>
        </Move>
        <Box x={20} y={60} w={212} h={134} />
        <Text x={36} y={86} color="soft">
          Orders
        </Text>
        <g transform="translate(38 118)">
          <Draw d={orders} on={session === 0} time={1100} />
        </g>
        <Box x={248} y={60} w={212} h={134} />
        <Text x={264} y={86} color="soft">
          Errors
        </Text>
        {[18, 26, 14, 48, 62, 40, 22].map((height, index) => (
          <Grow
            key={index}
            x={266 + index * 26}
            y={178 - height}
            w={16}
            h={height}
            up
            on={session === 0}
            delay={index * 60}
          />
        ))}
        <Box x={20} y={210} w={440} h={134} fill="none" stroke="line" dashed />
        <Move show={!restored}>
          <Text x={240} y={274} anchor="middle" color="soft">
            {step >= 1 ? 'Version 12 removed the latency panel' : 'Something used to be here'}
          </Text>
        </Move>
        <Move y={restored ? 0 : 36} show={restored}>
          <Box x={20} y={210} w={440} h={134} stroke="accent" />
          <Text x={36} y={236} color="soft">
            Latency
          </Text>
          <g transform="translate(38 256) scale(2.28 1.7)">
            <Draw d={latency} on={restored} delay={350} time={1200} width={1.5} />
          </g>
        </Move>
      </View>

      <View on={session === 1}>
        <Text x={20} y={34} size={18} bold>
          Checkout errors, last 30 minutes
        </Text>
        {kinds.map((kind, column) => (
          <Move key={kind} x={20 + column * 150} show={session === 1 && step >= 1} delay={300}>
            <Box y={296} w={140} h={44} />
            <Text x={70} y={323} anchor="middle" color={column === 0 ? 'ink' : 'soft'} bold={column === 0}>
              {kind}
            </Text>
          </Move>
        ))}
        {errors.map(({ kind, order }, index) => {
          const stack = errors.slice(0, index).filter((other) => other.kind === kind).length;
          const sorted = session === 1 && step >= 1;
          return (
            <Move
              key={order}
              x={sorted ? 20 + kind * 150 : 170}
              y={sorted ? 240 - stack * 56 : 58 + index * 56}
              delay={sorted ? index * 110 : 0}
            >
              <Box w={140} h={46} fill={sorted && kind === 0 ? 'accent' : 'raised'} />
              <circle cx="20" cy="23" r="5" fill="var(--bad)" />
              <text
                x="36"
                y="28"
                fontSize="14"
                fontWeight="500"
                fill={sorted && kind === 0 ? '#17191c' : 'var(--ink)'}
              >
                {`Order ${order}`}
              </text>
            </Move>
          );
        })}
      </View>

      <View on={session === 2}>
        {[
          { y: 14, title: 'Error rate', limit: 'above 2% for 5 minutes', d: 'M0 74 40 70 80 76 120 60 160 66 200 52 240 62 280 34 320 46 360 58 400 54' },
          { y: 190, title: 'Payment time', limit: 'slower than 1s for 10 minutes', d: 'M0 60 40 66 80 56 120 62 160 44 200 50 240 30 280 42 320 56 360 52 400 60' },
        ].map(({ y, title, limit, d }, index) => (
          <g key={title} transform={`translate(20 ${y})`}>
            <Box w={440} h={156} />
            <Text x={16} y={28} bold>
              {title}
            </Text>
            <g transform="translate(20 58)">
              <Draw d={d} on={session === 2} time={1300} delay={index * 150} />
            </g>
            <Move show={session === 2 && step >= 1} y={step >= 1 ? 0 : -12} delay={index * 250}>
              <path d="M16 72H424" stroke="var(--bad)" strokeWidth="2" strokeDasharray="6 6" />
              <Text x={408} y={28} anchor="end" color="soft">
                {limit}
              </Text>
              <Badge x={424} y={23} kind="good" r={9} />
            </Move>
          </g>
        ))}
      </View>
    </Canvas>
  );
}

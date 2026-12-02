import { motion } from 'motion/react';

interface GearDecorationProps {
  direction: 'clockwise' | 'counterclockwise';
  duration: number;
  className: string;
}

const TOOTH_COUNT = 12;
const CENTER = 100;
const ROOT_RADIUS = 76;
const TIP_RADIUS = 96;
const INNER_RADIUS = 40;

const GEAR_PATH = (() => {
  const points: string[] = [];

  for (let tooth = 0; tooth < TOOTH_COUNT; tooth += 1) {
    const pitch = (Math.PI * 2) / TOOTH_COUNT;
    const profile = [
      [-0.5, ROOT_RADIUS],
      [-0.34, ROOT_RADIUS],
      [-0.27, TIP_RADIUS],
      [-0.18, TIP_RADIUS],
      [0.18, TIP_RADIUS],
      [0.27, TIP_RADIUS],
      [0.34, ROOT_RADIUS],
      [0.5, ROOT_RADIUS],
    ];

    for (const [offset, radius] of profile) {
      const angle = -Math.PI / 2 + (tooth + offset) * pitch;
      const x = CENTER + Math.cos(angle) * radius;
      const y = CENTER + Math.sin(angle) * radius;
      points.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
    }
  }

  const innerCircle = `M ${CENTER} ${CENTER - INNER_RADIUS} a ${INNER_RADIUS} ${INNER_RADIUS} 0 1 0 0 ${INNER_RADIUS * 2} a ${INNER_RADIUS} ${INNER_RADIUS} 0 1 0 0 -${INNER_RADIUS * 2}`;
  return `M ${points.join(' L ')} Z ${innerCircle}`;
})();

export function GearDecoration({
  direction,
  duration,
  className,
}: GearDecorationProps) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{ rotate: direction === 'clockwise' ? 360 : -360 }}
      transition={{
        rotate: { duration, ease: 'linear', repeat: Infinity },
      }}
      className={`pointer-events-none absolute z-0 select-none text-sky-500/20 ${className}`}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full" fill="currentColor">
        <path d={GEAR_PATH} fillRule="evenodd" />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={INNER_RADIUS - 5}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>
    </motion.div>
  );
}

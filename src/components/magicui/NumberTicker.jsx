import CountUp from "../reactbits/CountUp";

/**
 * Magic UI `NumberTicker` wrapper backed by CountUp physics & reduced-motion support.
 */
export default function NumberTicker({ value, decimals = 0, suffix = "", className = "" }) {
  return (
    <span className={className}>
      <CountUp to={value} decimals={decimals} suffix={suffix} />
    </span>
  );
}

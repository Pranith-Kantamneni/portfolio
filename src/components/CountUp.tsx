import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type CountUpProps = {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  /** Start on mount instead of waiting for the element to enter the viewport. */
  immediate?: boolean;
};

/**
 * Counts a number up when it scrolls into view.
 *
 * A plain requestAnimationFrame loop keeps the interpolation exact for large
 * values (tens of thousands) and stops cleanly when the element unmounts.
 */
export const CountUp = ({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
  immediate = false,
}: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(0);
  const shouldStart = immediate || inView;

  useEffect(() => {
    if (!shouldStart || prefersReduced) return;

    let frame = 0;
    const start = performance.now();
    const duration = 1600;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(to * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [shouldStart, prefersReduced, to]);

  const current = prefersReduced ? to : value;
  const display =
    to >= 1000
      ? Math.round(current).toLocaleString("en-US")
      : current.toFixed(decimals);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

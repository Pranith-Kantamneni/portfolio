import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

const spring = { stiffness: 180, damping: 14, mass: 0.4 };

/**
 * Pulls its child gently toward the cursor. Desktop pointers only.
 * Motion values keep the pull off React's render path.
 */
export const Magnetic = ({ children, className = "", strength = 16 }: MagneticProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    x.set(((event.clientX - (rect.left + rect.width / 2)) / rect.width) * strength);
    y.set(((event.clientY - (rect.top + rect.height / 2)) / rect.height) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

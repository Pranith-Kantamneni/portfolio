import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type TiltProps = {
  children: ReactNode;
  className?: string;
  max?: number;
};

const spring = { stiffness: 140, damping: 18, mass: 0.5 };

/**
 * A subtle 3D tilt that follows the pointer, used on project visuals.
 * Motion values drive the transform directly so pointer movement never
 * re-renders the (fairly heavy) graphic inside.
 */
export const Tilt = ({ children, className = "", max = 5 }: TiltProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), spring);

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
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div ref={ref} onPointerMove={handleMove} onPointerLeave={reset} style={{ perspective: 1400 }}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};

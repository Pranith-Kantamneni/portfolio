import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const roles = [
  "AI/ML Engineer",
  "Backend Developer",
  "RAG Systems Builder",
  "ML Pipeline Engineer",
];

/**
 * A quiet rotating line of roles. It gives the hero something alive without
 * adding another full-screen animation; reduced-motion visitors see the first
 * role only.
 */
export const RoleTicker = ({ className = "" }: { className?: string }) => {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  return (
    <span
      className={`relative inline-flex min-h-[1.6em] items-center overflow-hidden align-bottom ${className}`}
      aria-label="AI/ML Engineer, Backend Developer"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[index]}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="block whitespace-nowrap"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

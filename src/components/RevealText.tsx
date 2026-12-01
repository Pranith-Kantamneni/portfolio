import { motion, useReducedMotion } from "framer-motion";

type RevealTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

const container = (delay: number, stagger: number) => ({
  hidden: {},
  show: {
    transition: { delayChildren: delay, staggerChildren: stagger },
  },
});

const word = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/**
 * Reveals a paragraph word by word as it enters the viewport.
 * A single viewport observer on the paragraph drives the stagger, so long
 * copy does not create one observer per word.
 * Falls back to plain text for reduced-motion visitors.
 */
export const RevealText = ({
  text,
  className = "",
  delay = 0,
  stagger = 0.016,
}: RevealTextProps) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={container(delay, stagger)}
    >
      {words.map((item, index) => (
        <span key={`${item}-${index}`} className="inline-block">
          <motion.span className="inline-block" variants={word}>
            {item}
          </motion.span>
          {index < words.length - 1 && <span aria-hidden="true">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
};

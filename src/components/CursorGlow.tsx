import { useEffect, useRef } from "react";

/**
 * A soft warm light that follows the cursor across the page.
 * Desktop / fine-pointer only, and disabled for reduced-motion users.
 * The light is a fixed-size layer moved with a transform, so pointer
 * movement composites instead of repainting the whole viewport.
 */
export const CursorGlow = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let frame = 0;
    const handleMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const node = ref.current;
        if (!node) return;
        node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        node.style.opacity = "1";
      });
    };

    const handleLeave = () => {
      if (ref.current) ref.current.style.opacity = "0";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden lg:block"
    >
      <div
        ref={ref}
        className="absolute left-0 top-0 h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-500"
        style={{
          marginLeft: "-280px",
          marginTop: "-280px",
          background:
            "radial-gradient(circle, rgba(172, 137, 104, 0.16), transparent 68%)",
          willChange: "transform",
        }}
      />
    </div>
  );
};

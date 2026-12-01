import { useCallback, useMemo, type ReactNode } from "react";
import { SectionTransitionContext } from "../hooks/useSectionTransition";

/**
 * Navigation is a plain, continuous scroll — no full-screen portal, no
 * slide-in "deck" moment. The provider only exists so every anchor on the
 * page shares the same offset-aware, reduced-motion-aware scroll behaviour.
 */

/** Fallback height of the sticky header (h-16) plus its progress hairline. */
const HEADER_OFFSET = 65;

export const SectionTransitionProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const goTo = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Measure the sticky header so notched / standalone viewports (where the
    // safe-area inset grows the header) still land exactly at the section top.
    const header = document.querySelector("header");
    const offset = header
      ? header.getBoundingClientRect().height
      : HEADER_OFFSET;

    const top =
      element.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReduced ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  const value = useMemo(() => ({ goTo }), [goTo]);

  return (
    <SectionTransitionContext.Provider value={value}>
      {children}
    </SectionTransitionContext.Provider>
  );
};

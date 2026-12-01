import { createContext, useContext } from "react";

export type SectionTransitionContextValue = {
  goTo: (id: string) => void;
};

export const SectionTransitionContext =
  createContext<SectionTransitionContextValue | null>(null);

export const useSectionTransition = () => {
  const context = useContext(SectionTransitionContext);
  if (!context) {
    throw new Error(
      "useSectionTransition must be used inside SectionTransitionProvider"
    );
  }
  return context;
};

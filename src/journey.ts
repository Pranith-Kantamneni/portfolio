export type ChapterMeta = {
  id: string;
  number: string;
  label: string;
  teaser: string;
};

export const chapters: ChapterMeta[] = [
  { id: "arrival", number: "01", label: "Arrival", teaser: "A name, and a starting point." },
  { id: "origins", number: "02", label: "Origins", teaser: "The ground this was built on." },
  { id: "craft", number: "03", label: "Craft", teaser: "How I think about building." },
  { id: "work", number: "04", label: "Work", teaser: "What I have shipped." },
  { id: "proof", number: "05", label: "Proof", teaser: "The moments that raised the bar." },
  { id: "horizon", number: "06", label: "Horizon", teaser: "Where this goes next." },
];

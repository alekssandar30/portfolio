// Canonical display order of the work index.
export const projectOrder = [
  "linetracker",
  "swap-fm",
  "finrelay",
  "nct",
  "tender-scanner",
  "ehzzo",
  "transkop",
] as const;

export function projectIndex(slug: string) {
  return projectOrder.indexOf(slug as (typeof projectOrder)[number]);
}

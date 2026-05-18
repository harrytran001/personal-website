import type { ReactNode } from 'react';

/** Highlights a quantitative result inside an experience bullet. */
export function Metric({ children }: { children: ReactNode }) {
  return <span className="metric">{children}</span>;
}

/** Highlights a keyword inside an open-source bullet. */
export function Kw({ children }: { children: ReactNode }) {
  return <span className="kw">{children}</span>;
}

import type { ReactNode } from "react";

export function SectionHeading({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <p className="section-label">{label}</p>
      <h2 className="section-title" id={id}>{children}</h2>
    </div>
  );
}

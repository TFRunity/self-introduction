import { CodeXml, Layers3, Network } from "lucide-react";

const areas = [
  { label: "Functional programming", icon: <span className="lambda" aria-hidden="true">λ</span> },
  { label: "Microservices & distributed systems", icon: <Layers3 aria-hidden="true" /> },
  { label: "Full-stack development", icon: <CodeXml aria-hidden="true" /> },
  { label: "System design & architecture", icon: <Network aria-hidden="true" /> },
];

export function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-heading">
      <h2 className="sr-only" id="experience-heading">Engineering experience</h2>
      <ul className="site-container experience-list">
        {areas.map(({ label, icon }) => (
          <li key={label}>{icon}<span>{label}</span></li>
        ))}
      </ul>
    </section>
  );
}

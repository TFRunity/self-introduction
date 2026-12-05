import { CodeXml, Layers3, Network } from "lucide-react";
import { Clouds } from "@/common/portfolio/view";
import styles from "./view.module.css";

const areas = [
  { label: "Functional programming", icon: <span className="lambda">λ</span> },
  { label: "Microservices & distributed systems", icon: <Layers3 size={24} /> },
  { label: "Full-stack development", icon: <CodeXml size={24} /> },
  { label: "System design & architecture", icon: <Network size={24} /> },
];

export function Experience() {
  return (
    <section className={`scene ${styles.experience}`} id="experience" aria-labelledby="experience-heading">
      <Clouds className={styles.backdrop} sizes="max(850px, 100vw)" />
      <h2 className="sr-only" id="experience-heading">Engineering experience</h2>
      <ul className={`site-container scene-content ${styles.list}`}>
        {areas.map(({ label, icon }) => (
          <li key={label}>
            <span className={styles.icon} aria-hidden="true">{icon}</span>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

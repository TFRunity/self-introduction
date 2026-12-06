import { CodeXml, Layers3, Network } from "lucide-react";
import { Clouds } from "@/common/portfolio/view";
import { copy } from "@/features/portfolio/copy";
import type { Locale } from "@/features/portfolio/locale";
import styles from "./view.module.css";

const areas = [
  { id: "functional", icon: <span className="lambda">λ</span> },
  { id: "distributed", icon: <Layers3 size={24} /> },
  { id: "fullStack", icon: <CodeXml size={24} /> },
  { id: "design", icon: <Network size={24} /> },
] as const;

export function Experience({ locale }: { locale: Locale }) {
  const text = copy[locale].experience;
  return (
    <section className={`scene ${styles.experience}`} id="experience" aria-labelledby="experience-heading">
      <Clouds className={styles.backdrop} sizes="max(850px, 100vw)" />
      <h2 className="sr-only" id="experience-heading">{text.heading}</h2>
      <ul className={`site-container scene-content ${styles.list}`}>
        {areas.map(({ id, icon }) => (
          <li key={id}>
            <span className={styles.icon} aria-hidden="true">{icon}</span>
            <span>{text[id]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

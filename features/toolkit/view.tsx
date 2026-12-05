import { Atom, CodeXml, Database, Layers3, Network, Search, Waves } from "lucide-react";
import { MountainLayer } from "@/common/portfolio/mountain-layer";
import { SequencePoster } from "@/common/portfolio/sequence-poster";
import { Clouds } from "@/common/portfolio/view";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./view.module.css";

const technologies = [
  { name: "Clojure", icon: <span className="lambda">λ</span> },
  { name: "Go", icon: <Waves /> },
  { name: "React", icon: <Atom /> },
  { name: "Next.js", icon: <span className={styles.toolMonogram}>N</span> },
  { name: "PostgreSQL", icon: <Database /> },
  { name: "Elasticsearch", icon: <Search /> },
  { name: "C# / .NET", icon: <span className={styles.toolMonogram}>.NET</span> },
  { name: "Microservices", icon: <Layers3 /> },
  { name: "Functional Programming", icon: <CodeXml /> },
  { name: "System Design", icon: <Network /> },
];

export function Toolkit() {
  return (
    <section className={`scene ${styles.toolkit}`} id="stack" aria-labelledby="stack-heading">
      <Clouds className={styles.toolkitClouds} sizes="70vw" />
      <MountainLayer className={styles.toolkitMountains} plane="foreground" sizes="(max-width: 639px) 82vw, 560px" />
      <div className={`site-container site-grid section-inner ${styles.toolkitGrid}`}>
        <div className={`scene-content ${styles.toolkitHeading}`}>
          <SectionHeading id="stack-heading" label="Technology">Engineering toolkit</SectionHeading>
        </div>
        <ul className={`scene-content ${styles.toolList}`} aria-label="Technologies and practices">
          {technologies.map(({ name, icon }) => (
            <li key={name}>
              <span className={styles.toolIcon} aria-hidden="true">{icon}</span>
              <span>{name}</span>
            </li>
          ))}
        </ul>
        <div className={`scene-art scene-artwork ${styles.toolkitArt}`} aria-hidden="true">
          <div className={styles.radar}>
            <SequencePoster sequence="radar" />
          </div>
        </div>
      </div>
    </section>
  );
}

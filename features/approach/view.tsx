import { Infinity, Layers3, Minus } from "lucide-react";
import { MountainLayer } from "@/common/portfolio/mountain-layer";
import { SceneImage } from "@/common/portfolio/view";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./view.module.css";

const principles = [
  { label: "Simplicity", icon: Minus },
  { label: "Composability", icon: Layers3 },
  { label: "Maintainability", icon: Infinity },
];

export function Approach() {
  return (
    <section className={`scene ${styles.approach}`} id="about" aria-labelledby="about-heading">
      <MountainLayer className={styles.approachMountains} plane="foreground" sizes="(max-width: 639px) 94vw, 46vw" />
      <div className={`site-container site-grid section-inner ${styles.approachGrid}`}>
        <div className={`scene-art scene-artwork ${styles.approachArt}`} aria-hidden="true">
          <SceneImage
            className={styles.approachLandscape}
            src="/assets/illustrations/approach.webp"
            width={1440}
            height={960}
            sizes="(max-width: 639px) 100vw, 57vw"
          />
        </div>
        <div className={`scene-content ${styles.approachCopy}`}>
          <SectionHeading id="about-heading" label="About">My approach</SectionHeading>
          <p className="body-copy">
            I favor simple designs and small, composable parts. Clear boundaries make it easier to change one part of a system without touching the rest.
          </p>
          <p className="body-copy">
            I use functional programming and system design to make behavior easier to understand, from core services to the interfaces people use.
          </p>
          <ul className={`flex flex-wrap gap-x-6 gap-y-4 ${styles.principleList}`}>
            {principles.map(({ label, icon: Icon }) => (
              <li key={label}><Icon aria-hidden="true" size={26} />{label}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

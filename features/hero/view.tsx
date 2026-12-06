import { Atom, Database } from "lucide-react";
import { Fragment } from "react";
import { MotionControl } from "@/common/portfolio/motion-control";
import { MountainLayer } from "@/common/portfolio/mountain-layer";
import { SequencePoster } from "@/common/portfolio/sequence-poster";
import { Clouds, WindCloud } from "@/common/portfolio/view";
import { ActionLink } from "@/components/ui/action-link";
import { GopherIcon } from "@/components/ui/gopher-icon";
import { HeroDrill, MechaEyes } from "./effects";
import { HeroPortrait } from "./portrait";
import { copy } from "@/features/portfolio/copy";
import type { Locale } from "@/features/portfolio/locale";
import styles from "./view.module.css";

export function Hero({ locale }: { locale: Locale }) {
  const text = copy[locale].hero;
  return (
    <section className={`scene ${styles.hero}`} id="top" aria-labelledby="hero-heading" data-motion-scene>
      <MountainLayer className={styles.heroMountains} plane="distant" sizes="68vw" />
      <Clouds className={styles.heroClouds} sizes="118vw" />
      <Clouds className={styles.highClouds} sizes="74vw" />
      <WindCloud className={styles.leftWindCloud} />
      <WindCloud className={styles.upperWindCloud} />
      <WindCloud className={styles.rightWindCloud} />
      <WindCloud className={styles.lowerWindCloud} />
      <MountainLayer
        className={styles.heroForeground}
        plane="foreground"
        sizes="(max-width: 639px) 76vw, (max-width: 1761px) 67vw, 1180px"
      />
      <div className={`site-container site-grid ${styles.heroGrid}`}>
        <div className={`scene-content ${styles.heroCopy}`}>
          <p className={`accent-slash ${styles.heroRole}`}>{text.role}</p>
          <h1 className={`display-heading ${styles.heroTitle}`} id="hero-heading">
            {text.title.lines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && <br />}{line}{" "}
              </Fragment>
            ))}
            <span>{text.title.accent}</span>
          </h1>
          <p className={`body-copy ${styles.heroDescription}`}>
            {text.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <ActionLink href="#projects">{text.work}</ActionLink>
            <ActionLink href="#about" variant="outline">{text.about}</ActionLink>
          </div>
          <ul className={`tag-list flex flex-wrap gap-2 ${styles.heroStack}`} aria-label={text.technologies}>
            <li><span className="lambda" aria-hidden="true">λ</span> Clojure</li>
            <li><GopherIcon size={18} /> Go</li>
            <li><Atom aria-hidden="true" size={16} /> React</li>
            <li><Database aria-hidden="true" size={16} /> PostgreSQL</li>
          </ul>
          <div className={styles.motionSlot}>
            <MotionControl labels={copy[locale].motion} />
          </div>
        </div>
        <div className={`scene-art scene-artwork ${styles.heroArt}`} aria-hidden="true">
          <div className={styles.heroMecha}>
            <SequencePoster sequence="robot-eyes" />
            <MechaEyes />
          </div>
          <div className={styles.heroDrill}>
            <HeroDrill />
          </div>
          <div className={styles.heroPortrait}>
            <HeroPortrait />
          </div>
        </div>
      </div>
    </section>
  );
}

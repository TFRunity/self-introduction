import { Atom, Database, Waves } from "lucide-react";
import { MotionControl } from "@/common/portfolio/motion-control";
import { MountainLayer } from "@/common/portfolio/mountain-layer";
import { SequencePoster } from "@/common/portfolio/sequence-poster";
import { Clouds } from "@/common/portfolio/view";
import { ActionLink } from "@/components/ui/action-link";
import { HeroDrill, MechaEyes } from "./effects";
import { HeroPortrait } from "./portrait";
import styles from "./view.module.css";

export function Hero() {
  return (
    <section className={`scene ${styles.hero}`} id="top" aria-labelledby="hero-heading" data-motion-scene>
      <MountainLayer className={styles.heroMountains} plane="distant" sizes="68vw" />
      <Clouds className={styles.heroClouds} sizes="118vw" />
      <Clouds className={styles.highClouds} sizes="74vw" />
      <MountainLayer
        className={styles.heroForeground}
        plane="foreground"
        sizes="(max-width: 639px) 76vw, (max-width: 1761px) 67vw, 1180px"
      />
      <div className={`site-container site-grid ${styles.heroGrid}`}>
        <div className={`scene-content ${styles.heroCopy}`}>
          <p className={`accent-slash ${styles.heroRole}`}>Backend-oriented Full-Stack Engineer</p>
          <h1 className={`display-heading ${styles.heroTitle}`} id="hero-heading">
            Building<br /> software.<br />
            Thinking <span>in systems.</span>
          </h1>
          <p className={`body-copy ${styles.heroDescription}`}>
            I build maintainable software with functional programming, microservices, and clean architecture.
          </p>
          <div className="flex flex-wrap gap-4">
            <ActionLink href="#projects">Explore my work</ActionLink>
            <ActionLink href="#about" variant="outline">About me</ActionLink>
          </div>
          <ul className={`tag-list flex flex-wrap gap-2 ${styles.heroStack}`} aria-label="Core technologies">
            <li><span className="lambda" aria-hidden="true">λ</span> Clojure</li>
            <li><Waves aria-hidden="true" size={16} /> Go</li>
            <li><Atom aria-hidden="true" size={16} /> React</li>
            <li><Database aria-hidden="true" size={16} /> PostgreSQL</li>
          </ul>
          <div className={styles.motionSlot}>
            <MotionControl className={styles.motionToggle} />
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

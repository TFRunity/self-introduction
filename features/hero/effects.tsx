import { SequencePoster } from "@/common/portfolio/sequence-poster";
import { SceneImage } from "@/common/portfolio/view";
import styles from "./effects.module.css";

const drillAtlas = {
  src: "/assets/animations/drill-spin.webp",
  width: 1440,
  height: 142,
  loading: "eager",
  unoptimized: true,
} as const;

export function MechaEyes() {
  return (
    <div className={styles.eyeGlow} aria-hidden="true">
      <span className={styles.eyeNear} />
      <span className={styles.eyeFar} />
    </div>
  );
}

export function HeroDrill() {
  return (
    <div className={styles.drillAssembly} aria-hidden="true">
      <SequencePoster sequence="drill" />
      <div className={styles.drillSpin} data-motion-atlas>
        <SceneImage {...drillAtlas} className={styles.atlasFrames} />
      </div>
    </div>
  );
}

export function GlassesGlint() {
  return (
    <div className={styles.glasses} aria-hidden="true">
      <div className={styles.lensNear}><span className={styles.glintBeam} /></div>
      <div className={styles.lensFar}><span className={styles.glintBeam} /></div>
      <span className={`${styles.glintSpark} ${styles.sparkNear}`} />
      <span className={`${styles.glintSpark} ${styles.sparkFar}`} />
    </div>
  );
}

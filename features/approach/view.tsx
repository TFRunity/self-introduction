import { Infinity, Layers3, Minus } from "lucide-react";
import { LayeredMotionImage } from "@/common/portfolio/layered-motion-image";
import { MotionControl } from "@/common/portfolio/motion-control";
import { MountainLayer } from "@/common/portfolio/mountain-layer";
import { SceneImage, WindCloud } from "@/common/portfolio/view";
import { SectionHeading } from "@/components/ui/section-heading";
import ridgeOutline from "./ridge-outline.json";
import { copy } from "@/features/portfolio/copy";
import type { Locale } from "@/features/portfolio/locale";
import styles from "./view.module.css";

const principles = [
  { id: "simplicity", icon: Minus },
  { id: "composability", icon: Layers3 },
  { id: "maintainability", icon: Infinity },
] as const;

const landscapeSize = { width: 1440, height: 960, sizes: "(max-width: 639px) 100vw, 57vw" };
const cloudClusters = [
  { className: styles.upperLeftCloud, sizes: "(max-width: 639px) 31vw, 320px" },
  { className: styles.highCloud, sizes: "(max-width: 639px) 18vw, 190px" },
  { className: styles.lowerLeftCloud, sizes: "(max-width: 639px) 34vw, 350px" },
  { className: styles.lowerRightCloud, sizes: "(max-width: 639px) 38vw, 390px" },
  { className: styles.farRightCloud, sizes: "(max-width: 639px) 28vw, 290px" },
];

function DrillRings() {
  return (
    <svg className={styles.drillRings} viewBox="0 0 1440 960" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="approach-landscape-cutout" clipPathUnits="objectBoundingBox">
          <path
            clipRule="evenodd"
            transform={`scale(${1 / landscapeSize.width} ${1 / landscapeSize.height})`}
            d={`M 0 0 H ${landscapeSize.width} V ${landscapeSize.height} H 0 Z ${ridgeOutline.path}`}
          />
        </clipPath>
        <mask id="approach-ring-occlusion" maskUnits="userSpaceOnUse" x="640" y="60" width="640" height="320">
          <rect x="640" y="60" width="640" height="320" fill="white" />
          <path d="M963 165 L1005 380 H920 Z" fill="black" />
        </mask>
      </defs>
      <g mask="url(#approach-ring-occlusion)" stroke="#fff6d8" strokeLinecap="round">
        <path
          className={`${styles.ringWisp} ${styles.outerRing}`}
          d="M696 268 C714 212 822 151 938 136 C1056 118 1174 139 1210 187 C1240 227 1194 277 1120 310 C1027 352 884 366 784 343 C716 328 686 300 696 268 Z"
          pathLength="100"
          strokeWidth="7"
        />
        <path
          className={`${styles.ringWisp} ${styles.innerRing}`}
          d="M806 281 C810 254 863 228 929 219 C998 209 1062 214 1084 242 C1104 269 1055 299 994 308 C932 321 868 317 830 305 C814 299 803 290 806 281 Z"
          pathLength="100"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
}

export function Approach({ locale }: { locale: Locale }) {
  const text = copy[locale].approach;
  return (
    <section className={`scene ${styles.approach}`} id="about" aria-labelledby="about-heading" data-motion-scene>
      <MountainLayer className={styles.approachMountains} plane="foreground" sizes="(max-width: 639px) 94vw, 46vw" />
      <div className={`site-container site-grid section-inner ${styles.approachGrid}`}>
        <div className={`scene-art scene-artwork ${styles.approachArt}`} aria-hidden="true">
          <div className={styles.approachCanvas}>
            <SceneImage
              {...landscapeSize}
              className={`${styles.approachLandscape} ${styles.approachPoster}`}
              src="/assets/illustrations/approach.webp"
            />
            <DrillRings />
            <div className={styles.drillCrop} data-motion-atlas>
              <SceneImage
                className={styles.drillFrames}
                src="/assets/animations/approach-drill-assembly.webp"
                width={4000}
                height={464}
                loading="lazy"
                unoptimized
              />
            </div>
            <SceneImage
              {...landscapeSize}
              className={styles.approachLandscape}
              src="/assets/illustrations/approach-character-clean.webp"
            />
            <WindCloud className={styles.capeCloud} sizes="(max-width: 639px) 17vw, 180px" />
            {cloudClusters.map(({ className, sizes }) => (
              <WindCloud key={className} className={`${styles.cloudCluster} ${className}`} sizes={sizes} />
            ))}
            <LayeredMotionImage
              image={{ ...landscapeSize, src: "/assets/illustrations/approach-cape-fabric.webp" }}
              stillMask="linear-gradient(90deg, transparent 36.94%, #000 39.17%)"
              movingLayers={[{
                id: "cape",
                className: styles.cape,
                clip: "inset(0 60.56% 0 0)",
                origin: "39.86% 31.35%",
              }]}
            />
          </div>
        </div>
        <div className={`scene-content ${styles.approachCopy}`}>
          <SectionHeading id="about-heading" label={text.label}>{text.heading}</SectionHeading>
          <p className="body-copy">
            {text.description}
          </p>
          <p className="body-copy">
            {text.practices}
          </p>
          <ul className={`flex flex-wrap gap-x-6 gap-y-4 ${styles.principleList}`}>
            {principles.map(({ id, icon: Icon }) => (
              <li key={id}><Icon aria-hidden="true" size={26} />{text[id]}</li>
            ))}
          </ul>
          <div className={styles.motionSlot}><MotionControl labels={copy[locale].motion} /></div>
        </div>
      </div>
    </section>
  );
}

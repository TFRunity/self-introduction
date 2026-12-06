import { Atom, Blocks, Database, Network, SearchCode, SquareFunction } from "lucide-react";
import { MotionControl } from "@/common/portfolio/motion-control";
import { MountainLayer } from "@/common/portfolio/mountain-layer";
import { SequencePoster } from "@/common/portfolio/sequence-poster";
import { Clouds, WindCloud } from "@/common/portfolio/view";
import { GopherIcon } from "@/components/ui/gopher-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { copy } from "@/features/portfolio/copy";
import type { Locale } from "@/features/portfolio/locale";
import styles from "./view.module.css";

const technologies = [
  { name: "Clojure", tone: "green", icon: <span className={`lambda ${styles.toolLambda}`}>λ</span> },
  { name: "Go", tone: "cyan", icon: <GopherIcon size={28} /> },
  { name: "React", tone: "cyan", icon: <Atom /> },
  { name: "Next.js", icon: <span className={`${styles.toolMonogram} ${styles.nextMark}`}>N</span> },
  { name: "PostgreSQL", tone: "blue", icon: <Database /> },
  { name: "Elasticsearch", tone: "gold", icon: <SearchCode /> },
  { name: "C# / .NET", tone: "lilac", icon: <span className={styles.toolMonogram}>.NET</span> },
];

const practices = [
  { id: "microservices", icon: <Blocks /> },
  { id: "functional", icon: <SquareFunction /> },
  { id: "design", icon: <Network /> },
] as const;

// Trace the dish rim clockwise in the poster's 396 × 396 coordinates.
const rimLights = [
  [56, 55], [109, 34], [181, 39], [249, 62], [318, 105],
  [371, 175], [333, 200], [267, 182], [197, 159], [127, 122],
];
const radarSweepDuration = 2800;

export function Toolkit({ locale }: { locale: Locale }) {
  const text = copy[locale].toolkit;
  const tools = [
    ...technologies,
    ...practices.map(({ id, icon }) => ({ name: text[id], icon, tone: "practice" })),
  ];
  return (
    <section className={`scene ${styles.toolkit}`} id="stack" aria-labelledby="stack-heading" data-motion-scene>
      <Clouds className={styles.toolkitClouds} sizes="70vw" />
      <div className={`scene-art ${styles.radarClouds}`} aria-hidden="true">
        <WindCloud className={styles.upperRadarCloud} />
        <WindCloud className={styles.lowerRadarCloud} />
      </div>
      <MountainLayer className={styles.toolkitMountains} plane="foreground" sizes="(max-width: 639px) 82vw, (max-width: 899px) 65vw, min(38vw, 560px)" />
      <div className={`scene-art scene-artwork ${styles.radar}`} aria-hidden="true">
        <SequencePoster sequence="radar" />
        <svg className={styles.radarLights} viewBox="0 0 396 396">
          <defs>
            <radialGradient id="toolkit-rim-light-glow">
              <stop stopColor="#ff4a42" />
              <stop offset=".38" stopColor="#ff332b" stopOpacity=".72" />
              <stop offset="1" stopColor="#ff332b" stopOpacity="0" />
            </radialGradient>
          </defs>
          {rimLights.map(([x, y], index) => (
            <g
              key={x}
              className={styles.rimLight}
              style={{
                animationDuration: `${radarSweepDuration}ms`,
                animationDelay: `${radarSweepDuration * (index - rimLights.length) / rimLights.length}ms`,
              }}
            >
              <circle cx={x} cy={y} r="16" fill="url(#toolkit-rim-light-glow)" />
              <circle cx={x} cy={y} r="4" fill="#ff514c" />
              <circle cx={x} cy={y} r="2.4" fill="#ffdfc8" />
            </g>
          ))}
        </svg>
      </div>
      <div className={`site-container site-grid section-inner ${styles.toolkitGrid}`}>
        <div className={`scene-content ${styles.toolkitHeading}`}>
          <SectionHeading id="stack-heading" label={text.label}>{text.heading}</SectionHeading>
          <MotionControl labels={copy[locale].motion} />
        </div>
        <ul className={`scene-content ${styles.toolList}`} aria-label={text.technologies}>
          {tools.map(({ name, tone, icon }) => (
            <li key={name} data-tone={tone}>
              <span className={styles.toolIcon} aria-hidden="true">{icon}</span>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

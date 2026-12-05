import { ArrowUpRight, AtSign, BriefcaseBusiness, CodeXml, Mail, Send } from "lucide-react";
import { MotionControl } from "@/common/portfolio/motion-control";
import { MountainLayer } from "@/common/portfolio/mountain-layer";
import { SceneImage, WindCloud } from "@/common/portfolio/view";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./view.module.css";

const channels = [
  { name: "LinkedIn", icon: AtSign, href: "https://www.linkedin.com/in/alexey-dust-a082b8451/" },
  { name: "GitHub", icon: CodeXml },
  { name: "Telegram", icon: Send },
  { name: "Email", icon: Mail },
  { name: "Upwork", icon: BriefcaseBusiness },
];

const cloudBank = { src: "/assets/backgrounds/contact-cloud-bank.webp", width: 2172, height: 170, sizes: "100vw" };
const cloudRows = [styles.contactClouds, `${styles.contactClouds} ${styles.middleBank}`, `${styles.contactClouds} ${styles.lowestBank}`];

// Positions are percentages of the footer sky above the cloud bank.
const stars = [
  [3, 5], [12, 3], [24, 8], [31, 4], [42, 10], [50, 5], [60, 7], [72, 4], [87, 8], [97, 3],
  [7, 18], [17, 14], [28, 20], [38, 17], [54, 15], [65, 20], [78, 13], [92, 22],
  [2, 34], [13, 30], [22, 38], [35, 29], [48, 34], [58, 42], [70, 32], [83, 39], [96, 32],
  [8, 53], [29, 59], [44, 49], [68, 57], [90, 50],
  [18, 74], [55, 68], [80, 77], [4, 91], [73, 89],
];
const starTones = ["white", "gold", "blue"];

function ContactStars() {
  return (
    <div className={`scene-art ${styles.starField}`} aria-hidden="true">
      {stars.map(([x, y], index) => {
        const period = 4 + y / 8 + (index % 4) * .55;
        const phase = ((index * 17) % stars.length) / stars.length;

        return (
          <span key={index} className={styles.star} style={{ left: `${x}%`, top: `${y}%` }}>
            <span
              className={styles.starGlow}
              data-tone={starTones[index % starTones.length]}
              style={{ animationDuration: `${period}s`, animationDelay: `${-period * phase}s` }}
            />
          </span>
        );
      })}
    </div>
  );
}

function ContactClouds() {
  return (
    <div className={`scene-art scene-clouds ${styles.lowerSky}`} aria-hidden="true">
      {cloudRows.map((className) => (
        <div key={className} className={className}>
          <div className={styles.cloudTrack}>
            <SceneImage {...cloudBank} className={styles.cloudTile} />
            <SceneImage {...cloudBank} className={styles.cloudTile} />
          </div>
        </div>
      ))}
      <WindCloud className={styles.ridgeCloud} sizes="(max-width: 899px) 234px, (max-width: 1730px) 26vw, 450px" />
      <WindCloud className={`${styles.lowerCloud} ${styles.leftCloud}`} sizes="(max-width: 899px) 260px, (max-width: 1896px) 29vw, 550px" />
      <WindCloud className={`${styles.lowerCloud} ${styles.rightCloud}`} sizes="(max-width: 899px) 260px, (max-width: 1896px) 29vw, 550px" />
    </div>
  );
}

export function Contact() {
  return (
    <footer className={`scene ${styles.contact}`} id="contact" aria-labelledby="contact-heading" data-motion-scene>
      <ContactStars />
      <ContactClouds />
      <MountainLayer className={styles.contactMountains} plane="foreground" sizes="100vw" />
      <div className={`site-container site-grid section-inner scene-content ${styles.contactGrid}`}>
        <div className={styles.contactHeading}>
          <SectionHeading id="contact-heading" label="Contact">Let’s build something together</SectionHeading>
        </div>
        <div className={styles.contactCopy}>
          <p className="body-copy">I’m open to new projects, team opportunities, and collaborations.</p>
          <ul className="flex flex-wrap gap-3" aria-label="Contact channels">
            {channels.map(({ name, icon: Icon, href }) => (
              <li key={name}>
                {href ? (
                  <a className={styles.contactLink} href={href}>
                    <Icon aria-hidden="true" size={18} /> {name} <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                ) : (
                  <span className={`${styles.contactLink} ${styles.contactPending}`}>
                    <Icon aria-hidden="true" size={18} /> {name}
                    <span className="sr-only"> (link pending verification)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className={styles.motionSlot}><MotionControl /></div>
        </div>
      </div>
    </footer>
  );
}

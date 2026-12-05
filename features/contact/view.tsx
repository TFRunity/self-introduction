import { ArrowUpRight, AtSign, BriefcaseBusiness, CodeXml, Mail, Send } from "lucide-react";
import { MountainLayer } from "@/common/portfolio/mountain-layer";
import { Clouds } from "@/common/portfolio/view";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./view.module.css";

const channels = [
  { name: "LinkedIn", icon: AtSign, href: "https://www.linkedin.com/in/alexey-dust-a082b8451/" },
  { name: "GitHub", icon: CodeXml },
  { name: "Telegram", icon: Send },
  { name: "Email", icon: Mail },
  { name: "Upwork", icon: BriefcaseBusiness },
];

function ContactClouds() {
  return (
    <div className={`scene-clouds ${styles.contactClouds}`} aria-hidden="true">
      <div className={styles.cloudTrack}>
        <Clouds className={styles.cloudTile} />
        <Clouds className={styles.cloudTile} />
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <footer className={`scene ${styles.contact}`} id="contact" aria-labelledby="contact-heading">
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
        </div>
      </div>
    </footer>
  );
}

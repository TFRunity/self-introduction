import { ArrowUpRight } from "lucide-react";
import { MotionControl } from "@/common/portfolio/motion-control";
import { Clouds, SceneImage, WindCloud } from "@/common/portfolio/view";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "./content";
import { copy } from "@/features/portfolio/copy";
import type { Locale } from "@/features/portfolio/locale";
import styles from "./view.module.css";

function ProjectCard({
  project,
  locale,
  topics,
}: {
  project: (typeof projects)[number];
  locale: Locale;
  topics: string;
}) {
  const { title, description, tags, linkLabel } = project.copy[locale];
  const { href } = project;
  const linkLabelId = `project-${project.id}-link-label`;
  const surface = (
    <div className={styles.projectSurface}>
      <div className={`scene-art ${styles.projectArt}`} aria-hidden="true">
        <SceneImage
          className={styles.projectImage}
          src={`/assets/illustrations/${project.id}.webp`}
          width={960}
          height={640}
          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 899px) calc((100vw - 88px) / 2), (max-width: 1504px) calc((100vw - 112px) / 3), 464px"
        />
      </div>
      <div className={styles.projectCopy}>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className={`tag-list flex flex-wrap gap-2 ${styles.projectTags}`} aria-label={topics}>
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {href && (
          <span className={styles.projectLink} id={linkLabelId}>
            {linkLabel} <ArrowUpRight aria-hidden="true" size={16} />
          </span>
        )}
      </div>
    </div>
  );

  return (
    <article className={styles.projectCard}>
      {href ? (
        <a className={styles.projectAction} href={href} aria-labelledby={linkLabelId}>
          {surface}
        </a>
      ) : surface}
    </article>
  );
}

export function Projects({ locale }: { locale: Locale }) {
  const text = copy[locale].projects;
  return (
    <section className={`scene ${styles.projects}`} id="projects" aria-labelledby="projects-heading" data-motion-scene>
      <Clouds className={styles.projectsClouds} sizes="110vw" />
      <WindCloud className={styles.leftCloud} />
      <WindCloud className={styles.rightCloud} />
      <WindCloud className={`${styles.interiorCloud} ${styles.upperLeftCloud}`} />
      <WindCloud className={`${styles.interiorCloud} ${styles.upperRightCloud}`} />
      <WindCloud className={`${styles.interiorCloud} ${styles.lowerLeftCloud}`} />
      <WindCloud className={`${styles.interiorCloud} ${styles.lowerRightCloud}`} />
      <div className="site-container section-inner scene-content">
        <div className={styles.projectHeader}>
          <div className={styles.projectHeading}>
            <SectionHeading id="projects-heading" label={text.label}>{text.heading}</SectionHeading>
          </div>
          <MotionControl labels={copy[locale].motion} />
        </div>
        <div className={`site-grid ${styles.projectGrid}`}>
          {projects.map((project) => <ProjectCard key={project.id} project={project} locale={locale} topics={text.topics} />)}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { MotionControl } from "@/common/portfolio/motion-control";
import { Clouds, SceneImage, WindCloud } from "@/common/portfolio/view";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "./content";
import styles from "./view.module.css";

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const { link } = project;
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
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className={`tag-list flex flex-wrap gap-2 ${styles.projectTags}`} aria-label="Project topics">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {link && (
          <span className={styles.projectLink} id={linkLabelId}>
            {link.label} <ArrowUpRight aria-hidden="true" size={16} />
          </span>
        )}
      </div>
    </div>
  );

  return (
    <article className={styles.projectCard}>
      {link ? (
        <a className={styles.projectAction} href={link.href} aria-labelledby={linkLabelId}>
          {surface}
        </a>
      ) : surface}
    </article>
  );
}

export function Projects() {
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
            <SectionHeading id="projects-heading" label="Projects">Selected work</SectionHeading>
          </div>
          <MotionControl />
        </div>
        <div className={`site-grid ${styles.projectGrid}`}>
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}

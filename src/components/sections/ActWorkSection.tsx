type Project = {
  title: string;
  meta: string;
  aspect: "aspect-video" | "aspect-portrait";
  icon: string;
};

const FILM_PROJECTS: Project[] = [
  {
    title: "The Neon Void",
    meta: "Short Film, 2021",
    aspect: "aspect-video",
    icon: "▶",
  },
];

const AI_PROJECTS: Project[] = [
  {
    title: "Neural Synthesis",
    meta: "Generative Model, 2023",
    aspect: "aspect-portrait",
    icon: "◈",
  },
];

const ProjectCard = ({ project }: { project: Project }) => (
  <div className="project-card">
    <h3>{project.title}</h3>
    <p className="text-dim" style={{ marginTop: "0.5rem", marginBottom: "1rem" }}>
      {project.meta}
    </p>
    <div className={`image-placeholder hover-glow ${project.aspect}`}>
      <span className="placeholder-icon" aria-hidden="true">
        {project.icon}
      </span>
    </div>
  </div>
);

const ActWorkSection = () => (
  <section className="snap-section act-work" id="act-1">
    <div className="stage-light" style={{ opacity: 0.5 }} aria-hidden="true" />
    <div className="section-inner work-grid">
      <div className="work-center-line" aria-hidden="true" />

      <div className="work-track work-track--film">
        <div className="timeline-line" aria-hidden="true" />
        <div className="timeline-node" aria-hidden="true" />
        <h2 className="headline-ch">影像纪</h2>
        <p className="label-sm text-dim" style={{ marginBottom: "2rem" }}>
          Film Works
        </p>
        {FILM_PROJECTS.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>

      <div className="work-track work-track--ai">
        <div className="timeline-line" aria-hidden="true" />
        <div className="timeline-node" aria-hidden="true" />
        <h2 className="headline-ch">智能纪</h2>
        <p className="label-sm text-dim" style={{ marginBottom: "2rem" }}>
          AI Works
        </p>
        {AI_PROJECTS.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </div>
  </section>
);

export default ActWorkSection;

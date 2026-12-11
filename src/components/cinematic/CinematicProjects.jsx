import { useRef } from 'react';
import gsap from 'gsap';

/** Project cards stay in HTML so their links remain accessible. */
export default function CinematicProjects({ projects, accent }) {
  const cards = useRef([]);

  const enter = (element) =>
    gsap.to(element, {
      y: -7,
      duration: 0.4,
      ease: 'power2.out',
      boxShadow: `0 30px 100px ${accent}26`,
      borderColor: `${accent}66`,
    });

  const leave = (element) =>
    gsap.to(element, {
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
      boxShadow: '0 18px 70px rgba(0,0,0,.22)',
      borderColor: 'rgba(255,255,255,.1)',
    });

  if (!projects.length) {
    return (
      <div className="empty-project-state">
        <strong>Chapter awaiting a build.</strong>
        <p>
          Add a project with the matching Stone ID in <code>src/data.jsx</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="cinematic-projects">
      {projects.map((project, index) => (
        <article
          key={project.id}
          ref={(node) => {
            cards.current[index] = node;
          }}
          className="cinematic-project"
          style={{ '--project-accent': accent }}
          onMouseEnter={(event) => enter(event.currentTarget)}
          onMouseLeave={(event) => leave(event.currentTarget)}
        >
          <div className="project-index">{String(index + 1).padStart(2, '0')}</div>

          <div className="project-image-wrap">
            <img src={project.img} alt={project.title} loading="lazy" />
          </div>

          <div className="project-main">
            <p className="project-label">PROJECT / {project.title.toUpperCase()}</p>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
            {project.stack?.length > 0 && (
              <div className="project-stack">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            )}
          </div>

          <div className="project-links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer">
                Live ↗
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer">
                Code ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

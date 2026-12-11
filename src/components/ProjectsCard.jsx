import { FaArrowRight, FaGithub } from 'react-icons/fa';
import { TbWorldWww } from 'react-icons/tb';
import { STONES } from '../data';

/** Project card: image zoom, stone tag and a short stack list. */
const ProjectsCard = ({ title, text, img, live, repo, stone, stack = [], index = 0 }) => {
  const stoneData = STONES.find((item) => item.id === stone);
  const primary = live || repo;

  return (
    <article
      className="project-card"
      data-reveal
      style={{ '--c': stoneData?.accent ?? '#0ea5e9', '--d': `${(index % 3) * 90}ms` }}
    >
      <div className="project-media">
        {stoneData && (
          <span className="stone-tag" style={{ '--c': stoneData.accent }}>
            <i aria-hidden="true" />
            {stoneData.name} stone
          </span>
        )}
        <img src={img} alt={title} loading="lazy" />
      </div>

      <div className="project-body">
        <h3>{title}</h3>
        <p>{text}</p>

        {stack.length > 0 && (
          <div className="stack">
            {stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}

        <div className="project-actions">
          {live && (
            <a href={live} target="_blank" rel="noreferrer">
              <TbWorldWww /> Live
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer">
              <FaGithub /> Code
            </a>
          )}
          {primary && (
            <a href={primary} target="_blank" rel="noreferrer" aria-label={`Open ${title}`} style={{ marginLeft: 'auto' }}>
              <FaArrowRight />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectsCard;

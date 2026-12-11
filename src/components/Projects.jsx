import SectionTitle from './SectionTitle';
import { projects } from '../data';
import ProjectsCard from './ProjectsCard';

const Projects = () => {
  return (
    <section className="section" id="projects">
      <div className="align-element">
        <SectionTitle text="Selected work" index="03 / Projects" />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectsCard key={project.id} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

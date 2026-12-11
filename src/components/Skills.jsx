import SectionTitle from './SectionTitle';
import { skills } from '../data';

const accents = ['#0ea5e9', '#7c5cff', '#d9a24c'];

const Skills = () => {
  return (
    <section className="section" id="skills">
      <div className="align-element">
        <SectionTitle text="Tech-Stack" index="01 / Skills" />

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article
              key={skill.id}
              className="skill-card"
              data-reveal
              style={{ '--c': accents[index % accents.length], '--d': `${index * 90}ms` }}
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
                event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
              }}
            >
              <span className="skill-index">0{index + 1}</span>
              <span className="skill-icon">{skill.icon}</span>
              <h4>{skill.title}</h4>
              <p>{skill.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

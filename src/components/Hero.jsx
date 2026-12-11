import { FaArrowRight, FaDownload, FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PROFILE, STONES, cinematicSkills } from '../data';

/** Landing section: animated headline, stone orbit and a skill marquee. */
const Hero = ({ onChangeMode }) => {
  const marqueeItems = [...cinematicSkills, ...cinematicSkills];

  return (
    <section id="home" className="hero-section">
      <div className="align-element">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Anubhav Biswas · Full-stack developer</p>

            <h1 className="hero-title">
              <span className="hero-line">
                <span>Calm interfaces.</span>
              </span>
              <span className="hero-line">
                <span style={{ animationDelay: '90ms' }}>
                  <em>Solid</em> backends.
                </span>
              </span>
              <span className="hero-line">
                <span style={{ animationDelay: '180ms' }}>Applied AI.</span>
              </span>
            </h1>

            <p className="hero-lead">
              I am a Computer Science undergraduate. I turn hard ideas into fast, production-ready
              web systems — real-time APIs, clean React front ends and models that actually ship.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                View my work <FaArrowRight />
              </a>
              <a className="btn btn-cv" href="/Anubhav-Biswas-CV.pdf" download="Anubhav-Biswas-CV.pdf">
                Download CV <FaDownload />
              </a>
            </div>

            <button className="hero-mode" onClick={onChangeMode}>
              <span className="mode-dot" />
              Enter cinematic mode
            </button>

            <div className="hero-social">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email">
                <FaEnvelope />
              </a>
              <a className="hero-note is-open" href="#contact">
                <i aria-hidden="true" />
                Open to work · 2026
              </a>
            </div>
          </div>

          <div className="hero-arc" aria-hidden="true">
            <span className="arc-ring arc-ring-1" />
            <span className="arc-ring arc-ring-2" />
            <span className="arc-ring arc-ring-3" />
            <span className="arc-glow" />
            <span className="arc-core" />

            {STONES.map((stone, index) => (
              <span
                className="arc-stone"
                key={stone.id}
                style={{ '--a': `${index * 60}deg`, '--c': stone.accent }}
              >
                <span className="arc-orb" style={{ '--d': `${index * 0.4}s` }} />
                <span className="arc-label">{stone.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {marqueeItems.map((item, index) => (
            <span key={`${item}-${index}`}>
              {item} <i aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;

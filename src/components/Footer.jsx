import { FaArrowUp, FaDownload, FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PROFILE } from '../data';

/** Closing section: contact call to action and links. */
const Footer = () => {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-glow" aria-hidden="true" />

      <div className="align-element">
        <div className="footer-cta" data-reveal>
          <p className="eyebrow">04 / Contact</p>
          <h2>
            Let’s build
            <br />
            something <em>solid.</em>
          </h2>
          <p>
            I am open to internships, junior roles and collaborations in full-stack development,
            real-time systems and applied AI. The fastest way to reach me is email.
          </p>

          <div className="footer-actions">
            <a className="footer-mail" href={`mailto:${PROFILE.email}`}>
              <FaEnvelope /> {PROFILE.email}
            </a>
            <a className="footer-cv" href="/Anubhav-Biswas-CV.pdf" download="Anubhav-Biswas-CV.pdf">
              <FaDownload /> Download CV
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              <FaGithub style={{ marginRight: 8 }} /> GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedinIn style={{ marginRight: 8 }} /> LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`}>
              <FaEnvelope style={{ marginRight: 8 }} /> Email
            </a>
          </div>

          <span className="footer-meta">© {new Date().getFullYear()} Anubhav Biswas</span>

          <a className="top-link" href="#home">
            <FaArrowUp /> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

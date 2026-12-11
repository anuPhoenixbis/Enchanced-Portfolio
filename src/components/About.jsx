import aboutSvg from '../assets/about.svg';
import SectionTitle from './SectionTitle';

const About = () => {
  return (
    <section className="section" id="about">
      <div className="align-element">
        <SectionTitle text="Components and Caffeine" index="02 / About" />

        <div className="about-grid">
          <div className="about-visual" data-reveal>
            <img src={aboutSvg} alt="Illustration of a developer workspace" />
          </div>

          <article className="about-copy" data-reveal style={{ '--d': '120ms' }}>
            <p className="eyebrow">The short version</p>
            <p>
              I’m a Computer Science undergraduate focused on building scalable backend systems
              and applied AI solutions. With strong DSA fundamentals and hands-on experience across
              ML and full-stack development, I enjoy turning complex ideas into production-ready
              applications.
            </p>

            <div className="about-stats">
              <div className="stat">
                <b>8+</b>
                <span>Shipped builds</span>
              </div>
              <div className="stat">
                <b>Real-time</b>
                <span>Sockets · APIs</span>
              </div>
              <div className="stat">
                <b>MERN</b>
                <span>Core stack</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;

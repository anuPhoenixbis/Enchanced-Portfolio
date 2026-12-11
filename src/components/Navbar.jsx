import { useEffect, useState } from 'react';
import { links } from '../data';

/** Sticky glass navigation for the light portfolio. */
const Navbar = ({ onChangeMode }) => {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`site-nav ${stuck ? 'is-stuck' : ''}`}>
      <div className="align-element nav-inner">
        <a href="#home" className="brand">
          <i aria-hidden="true" />
          Web<span>Dev</span>
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a key={link.id} href={link.href} className="nav-link">
              {link.text}
            </a>
          ))}
          <a href="#contact" className="nav-link">
            contact
          </a>
        </div>

        <button className="mode-button" onClick={onChangeMode} aria-label="Enter cinematic mode">
          <span className="mode-dot" />
          Cinematic Mode
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

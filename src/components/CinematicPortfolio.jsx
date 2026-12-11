import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE, cinematicSkills, STONES, projects, STONE_MODEL_OBJECTS } from '../data';
import Stone from './cinematic/Stone';
import CinematicProjects from './cinematic/CinematicProjects';
import SkillsOrbit from './cinematic/SkillsOrbit';

gsap.registerPlugin(ScrollTrigger);

function SceneAtmosphere({ activeStone, still = false }) {
  const ring = useRef();
  useFrame((state) => {
    if (!ring.current) return;
    if (!still) {
      ring.current.rotation.z = state.clock.elapsedTime * 0.045;
      ring.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.12;
    }
    ring.current.material.opacity = activeStone ? 0.16 : 0.07;
  });

  return (
    <>
      <mesh ref={ring} position={[0, 0.1, -1.25]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.7, 0.008, 8, 160]} />
        <meshBasicMaterial color={activeStone ? STONES.find((s) => s.id === activeStone)?.accent ?? '#ffffff' : '#ffffff'} transparent opacity={0.07} blending={THREE.AdditiveBlending} />
      </mesh>
      <Sparkles count={still ? 90 : 300} scale={[12, 8, 8]} size={1.05} speed={still ? 0 : 0.16} opacity={0.48} />
    </>
  );
}

function StoneScene({ activeStone, progress, still = false }) {
  const rig = useRef();

  useFrame((state) => {
    if (!rig.current || still) return;
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, state.pointer.x * 0.11, 0.035);
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -state.pointer.y * 0.06, 0.035);
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.15, 8.4]} fov={41} />
      <ambientLight intensity={0.18} />
      <directionalLight position={[4, 5, 5]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-3, 2, 4]} intensity={1.2} color="#7c3aed" />
      <pointLight position={[3, -2, 4]} intensity={1.1} color="#2563eb" />

      <group ref={rig}>
        {STONES.map((stone, index) => (
          <Stone
            key={stone.id}
            stone={stone}
            index={index}
            active={activeStone === stone.id}
            progress={progress}
            motion={!still}
            modelObjectNames={STONE_MODEL_OBJECTS[stone.id] ?? []}
          />
        ))}
        <SceneAtmosphere activeStone={activeStone} still={still} />
      </group>
    </>
  );
}

function StoneRail({ activeStone, still = false }) {
  return (
    <aside className="stone-rail" aria-label="Portfolio chapters">
      <span className="stone-rail-line" />
      {STONES.map((stone, index) => (
        <button
          type="button"
          className={`stone-rail-item ${activeStone === stone.id ? 'is-active' : ''}`}
          key={stone.id}
          onClick={() =>
            document.getElementById(`stone-${stone.id}`)?.scrollIntoView({
              behavior: still ? 'auto' : 'smooth',
              block: 'center',
            })
          }
          aria-label={`Jump to the ${stone.name} chapter`}
        >
          <span className="stone-rail-dot" style={{ '--stone-accent': stone.accent }} />
          <span className="stone-rail-label">
            {String(index + 1).padStart(2, '0')} / {stone.name}
          </span>
        </button>
      ))}
    </aside>
  );
}

export default function CinematicPortfolio({ onExit, still = false, active = false }) {
  const root = useRef();
  const exitButton = useRef(null);
  const [activeStone, setActiveStone] = useState(null);
  const [progress, setProgress] = useState(0);

  const grouped = useMemo(
    () => Object.fromEntries(STONES.map((stone) => [stone.id, projects.filter((project) => project.stone === stone.id)])),
    []
  );

  useEffect(() => {
    // Less motion: keep every chapter in its final position, no scroll tweens.
    if (still) return undefined;

    const ctx = gsap.context(() => {
      // Intro typography arrives in layers rather than all at once.
      gsap.fromTo('.cinematic-intro .cinematic-copy', { y: 55, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' });
      gsap.fromTo('.skills-orbit-v2', { scale: 0.55, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.4, delay: 0.25, ease: 'power3.out' });

      gsap.utils.toArray('.stone-chapter').forEach((chapter) => {
        const copy = chapter.querySelector('.stone-chapter-copy');
        const cards = chapter.querySelectorAll('.cinematic-project');
        const disc = chapter.querySelector('.stone-bg-disc');

        gsap.fromTo(copy, { y: 110, opacity: 0.1 }, {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: chapter, start: 'top 88%', end: 'top 28%', scrub: true },
        });
        gsap.fromTo(cards, { y: 55, opacity: 0, scale: 0.97 }, {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: chapter, start: 'top 68%', end: 'top 38%', scrub: true },
        });
        if (disc) {
          gsap.fromTo(disc, { scale: 0.6, opacity: 0 }, {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: chapter, start: 'top 90%', end: 'top 20%', scrub: true },
          });
        }
      });

      ScrollTrigger.create({
        start: 0,
        end: () => ScrollTrigger.maxScroll(window),
        onUpdate: (self) => setProgress(self.progress),
      });
    }, root);
    return () => ctx.revert();
  }, [still]);

  useEffect(() => {
    /*
     * One observer for the whole story. A Stone appears only while its chapter
     * owns the most screen space, and every quiet section (intro, skills,
     * ending) simply leaves no chapter to show, so the background stays empty.
     */
    const chapters = STONES.map((stone) => ({
      id: stone.id,
      node: document.getElementById(`stone-${stone.id}`),
    })).filter((chapter) => chapter.node);

    if (!chapters.length) return undefined;

    const ratios = new Map(chapters.map((chapter) => [chapter.id, 0]));

    const pickChapter = () => {
      let winner = null;
      let best = 0;
      ratios.forEach((ratio, id) => {
        if (ratio > best) {
          best = ratio;
          winner = id;
        }
      });
      setActiveStone(best > 0.4 ? winner : null);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.dataset.stoneChapter;
          if (id) ratios.set(id, entry.intersectionRatio);
        });
        pickChapter();
      },
      { threshold: Array.from({ length: 21 }, (_, index) => index / 20) }
    );

    chapters.forEach((chapter) => {
      chapter.node.dataset.stoneChapter = chapter.id;
      observer.observe(chapter.node);
    });

    return () => observer.disconnect();
  }, []);

  // Focus goes to the exit control, so the hidden light page never keeps it.
  useEffect(() => {
    if (!active) return undefined;
    const frame = requestAnimationFrame(() => {
      exitButton.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <main ref={root} className="cinematic-site">
      <div className="cinematic-vignette" aria-hidden="true" />
      <div className="cinematic-nebula" aria-hidden="true" />
      <div className="cosmic-grid" aria-hidden="true" />

      <button ref={exitButton} className="exit-mode" onClick={onExit} aria-label="Exit cinematic mode">× Exit Mode</button>
      <StoneRail activeStone={activeStone} still={still} />

      <div className="cinematic-webgl" aria-hidden="true">
        <Canvas dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
          <color attach="background" args={['#020207']} />
          <StoneScene activeStone={activeStone} progress={progress} still={still} />
        </Canvas>
      </div>

      <section className="cinematic-intro cinematic-chapter">
        <div className="cinematic-copy">
          <p className="cinematic-kicker">ANUBHAV BISWAS / CINEMATIC MODE</p>
          <h1 className="cinematic-title">Six stones.<br />Six stories.</h1>
          <p className="cinematic-subtitle">The Stones are the interface. Scroll to bring each chapter and its projects to life.</p>
          <div className="intro-rule" />
          <p className="intro-note">THE CONSTELLATION IS QUIET.<br />UNTIL YOU MOVE.</p>
        </div>

        {/* New SkillsOrbit with 3D stones + text labels */}
        <SkillsOrbit skills={cinematicSkills} still={still} />

        <div className="scroll-hint">SCROLL TO AWAKEN THE STONES ↓</div>
      </section>

      <section className="skills-chapter cinematic-chapter">
        <div className="chapter-copy">
          <p className="cinematic-kicker">THE CONSTELLATION</p>
          <h2>Skills before spectacle.</h2>
          <p>The technology orbit introduces the vocabulary behind the work. Then the constellation breaks into six focused chapters.</p>
        </div>
      </section>

      {STONES.map((stone, index) => (
        <section id={`stone-${stone.id}`} className="stone-chapter cinematic-chapter" style={{ '--stone-accent': stone.accent }} key={stone.id}>
          {/* Glowing stone backdrop disc — replaces the invisible black circle */}
          <div className="stone-bg-disc" aria-hidden="true" style={{ '--stone-accent': stone.accent }}>
            <div className="stone-disc-gem" />
            <div className="stone-disc-ring stone-disc-ring-1" />
            <div className="stone-disc-ring stone-disc-ring-2" />
            <div className="stone-disc-ring stone-disc-ring-3" />
          </div>

          <div className="stone-chapter-copy">
            <div className="stone-heading-row">
              <div>
                <p className="cinematic-kicker">{String(index + 1).padStart(2, '0')} / {stone.name.toUpperCase()}</p>
                <h2>{stone.name}</h2>
                <p className="stone-subtitle">{stone.subtitle}</p>
              </div>
              <div className="stone-status"><span /> ACTIVE CHAPTER</div>
            </div>
            <div className="stone-energy-line"><span /></div>
            {grouped[stone.id].length > 0 ? (
              <CinematicProjects projects={grouped[stone.id]} accent={stone.accent} />
            ) : (
              /* The Soul chapter has no project, so it closes the story with contact. */
              <div className="cinematic-projects">
                <article className="cinematic-project cinematic-contact" style={{ '--project-accent': stone.accent }}>
                  <div className="project-index">01</div>
                  <div className="project-main">
                    <p className="project-label">CONTACT / {PROFILE.name.toUpperCase()}</p>
                    <h3>Let us talk.</h3>
                    <p>
                      The six stones end here. Reach me on GitHub or LinkedIn, send an email,
                      or take the CV with you.
                    </p>
                  </div>
                  <div className="project-links">
                    <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                    <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
                    <a href="/Anubhav-Biswas-CV.pdf" download>CV ↓</a>
                  </div>
                </article>
              </div>
            )}
          </div>
        </section>
      ))}

      <section className="cinematic-ending cinematic-chapter">
        <div>
          <div className="ending-sun" aria-hidden="true">
            <span className="ring" />
            <span className="ring" />
            <span className="ring" />
            <span className="mini-stones">
              {STONES.map((stone, index) => (
                <i
                  key={stone.id}
                  style={{ '--c': stone.accent, '--d': `${index * 0.35}s` }}
                />
              ))}
            </span>
          </div>
          <p className="cinematic-kicker">THE SIX STONES COMPLETE THE STORY</p>
          <h2>Build. Learn.<br />Repeat.</h2>
          <p className="cinematic-subtitle">The portfolio is back in your hands. Choose a link, or return to the original universe.</p>
          <div className="ending-links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
            <button onClick={onExit}>Return to original portfolio</button>
          </div>
        </div>
      </section>
    </main>
  );
}

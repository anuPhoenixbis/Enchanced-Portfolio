import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Outlet from './components/Outlet';
import SnapTransition from './components/SnapTransition';
import ScrollProgress from './components/ScrollProgress';
import CursorGlow from './components/CursorGlow';

/*
 * The cinematic world carries three.js and GSAP ScrollTrigger. Keep it out of
 * the first bundle, so the light portfolio paints without waiting for 3D.
 * The module is fetched when the pointer or keyboard reaches a mode button,
 * and again on the click itself.
 */
const loadCinematic = () => import('./components/CinematicPortfolio');
const CinematicPortfolio = lazy(loadCinematic);

function App() {
  const [cinematic, setCinematic] = useState(false);
  const [cinematicMounted, setCinematicMounted] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const transition = useRef(null);

  const enterCinematic = useCallback(() => {
    if (transitioning || cinematic) return;
    loadCinematic();
    setCinematicMounted(true);
    setTransitioning(true);
    transition.current?.playIn(() => {
      setCinematic(true);
      setTransitioning(false);
      window.scrollTo(0, 0);
    });
  }, [cinematic, transitioning]);

  const exitCinematic = useCallback(() => {
    if (transitioning || !cinematic) return;
    setTransitioning(true);
    transition.current?.playOut(() => {
      setCinematic(false);
      setCinematicMounted(false);
      setTransitioning(false);
      window.scrollTo(0, 0);
    });
  }, [cinematic, transitioning]);

  useEffect(() => {
    document.body.classList.toggle('cinematic-active', cinematic);
    return () => document.body.classList.remove('cinematic-active');
  }, [cinematic]);

  return (
    <>
      {/*
        Keep both worlds mounted while cinematic mode is open.

        This is important for the reverse Snap: when cinematic mode exits,
        the original portfolio is already underneath the transition layer,
        so the particles can reconstruct it instead of revealing a blank DOM.
      */}
      <div className={cinematic ? 'normal-world normal-world-hidden' : 'normal-world'} aria-hidden={cinematic}>
        <ScrollProgress />
        <CursorGlow />
        <Navbar onChangeMode={enterCinematic} />
        <Outlet onChangeMode={enterCinematic} />
      </div>

      {cinematicMounted && (
        <div className={cinematic ? 'cinematic-world' : 'cinematic-world cinematic-world-hidden'} aria-hidden={!cinematic}>
          <Suspense fallback={<div className="cinematic-loading">Loading cinematic mode</div>}>
            <CinematicPortfolio onExit={exitCinematic} />
          </Suspense>
        </div>
      )}

      <SnapTransition ref={transition} />
    </>
  );
}

export default App;

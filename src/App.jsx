import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import { reduced } from './lib/motion.jsx';
import Header from './sections/Header.jsx';
import Hero from './sections/Hero.jsx';
import Sites from './sections/Sites.jsx';
import Automation from './sections/Automation.jsx';
import Video from './sections/Video.jsx';
import Models from './sections/Models.jsx';
import Apps from './sections/Apps.jsx';
import How from './sections/How.jsx';
import Contact from './sections/Contact.jsx';
import Viewer from './sections/Viewer.jsx';

export default function App() {
  const [view, setView] = useState(null); // a film or a picture opened large
  const open = useCallback(v => setView(v), []);
  const close = useCallback(() => setView(null), []);

  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ respectReducedMotion: false, duration: 1.15, easing: t => 1 - Math.pow(1 - t, 3.2), anchors: { offset: -64 } });
    window.__lenis = lenis;
    let raf = requestAnimationFrame(function loop(t) { lenis.raf(t); raf = requestAnimationFrame(loop); });
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = undefined; };
  }, []);

  // a link such as /#automation, sent to a client, lands on its section
  useEffect(() => {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el) requestAnimationFrame(() => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 64, behavior: 'instant' }));
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <a className="skip" href="#websites">Skip to the work</a>
      <Header />
      <main>
        <Hero open={open} />
        <Sites />
        <Automation open={open} />
        <Video open={open} />
        <Models />
        <Apps />
        <How />
        <Contact />
      </main>
      <Viewer view={view} close={close} />
    </MotionConfig>
  );
}

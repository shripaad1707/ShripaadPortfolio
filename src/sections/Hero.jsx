import { useLayoutEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FILMS, SCREEN, SKILLS } from '../content.js';
import { EASE, Lines, reduced } from '../lib/motion.jsx';
import { Arrow, Play } from './bits.jsx';

/** The laptop's screen is a real part of the page, laid over the picture. */
function Screen() {
  const fit = useRef(null);
  useLayoutEffect(() => {
    const el = fit.current;
    const size = () => { el.style.transform = `scale(${el.parentElement.clientWidth / 1670})`; };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el.parentElement);
    return () => ro.disconnect();
  }, []);
  const still = reduced();
  const on = (d, y = 0) => (still ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: EASE, delay: d } });
  return (
    <div className="fit" ref={fit}>
      <div className="lid"><motion.div className="screen" {...on(0.7)}>
        <i className="notch" aria-hidden="true" />
        <div className="screen-head"><strong>My Work</strong><a href="#websites">View All <Arrow /></a></div>
        <div className="screen-grid">
          {SCREEN.map((c, i) => (
            <motion.a key={c.title} href={c.href} {...(c.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} {...on(1 + i * 0.12, 26)}>
              <img src={c.img} alt="" />
              <span><b>{c.title}</b>{c.sub}</span>
            </motion.a>
          ))}
        </div>
      </motion.div></div>
    </div>
  );
}

export default function Hero({ open }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const still = reduced();
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '9%']);
  const lift = useTransform(scrollYProgress, [0, 0.8], [0, -70]);
  const fade = useTransform(scrollYProgress, [0.25, 0.8], [1, 0]);
  const up = d => (still ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: EASE, delay: d } });
  return (
    <>
      <section className="hero" id="top" ref={ref}>
        <motion.div className="scene" style={still ? undefined : { y: drift }}>
          <img src="img/hero/scene.webp" srcSet="img/hero/scene-1600.webp 1600w, img/hero/scene.webp 2560w" sizes="(max-width: 960px) 165vw, 100vw" alt="An open laptop on a green podium, showing my work" fetchPriority="high" />
          <Screen />
        </motion.div>
        <motion.div className="hero-copy" style={still ? undefined : { y: lift, opacity: fade }}>
          <Lines as="h1" now delay={0.15} lines={['I build what', 'customers see, and', <>what <em>works</em> behind it.</>]} />
          <motion.p {...up(0.6)}>3D models, websites, videos, AI automation and apps for startups and growing brands.</motion.p>
          <motion.div className="hero-do" {...up(0.75)}>
            <a className="pill big" href="#websites">Explore My Work <Arrow /></a>
            <button className="reel" onClick={() => open({ kind: 'film', ...FILMS.reel })}><Play /> Watch Showreel</button>
          </motion.div>
        </motion.div>
      </section>
      <div className="skills" id="skills">
        <div className="w">{SKILLS.map(([t, d, h]) => <a key={h} href={h}><b>{t}</b><span>{d}</span></a>)}</div>
      </div>
    </>
  );
}

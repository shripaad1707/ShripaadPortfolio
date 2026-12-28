import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

export const EASE = [0.16, 1, 0.3, 1];
// Everyone gets the motion: many Windows computers ask for less only because animation effects are switched off for speed.
export const reduced = () => false;

/** Fades up once, the first time it is seen. */
export function Reveal({ as = 'div', delay = 0, y = 18, children, ...rest }) {
  const Tag = motion[as];
  if (reduced()) { const Plain = as; return <Plain {...rest}>{children}</Plain>; }
  return (
    <Tag initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.9, ease: EASE, delay }} {...rest}>
      {children}
    </Tag>
  );
}

/** A heading whose lines rise out of a mask. */
export function Lines({ as: As = 'h2', lines, now, delay = 0, ...rest }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const still = reduced();
  return (
    <As ref={ref} {...rest}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <motion.span style={{ display: 'block' }} initial={still ? false : { y: '112%' }} animate={now || seen ? { y: '0%' } : undefined} transition={{ duration: 1.3, ease: EASE, delay: delay + i * 0.1 }}>
            {line}
          </motion.span>
          {i < lines.length - 1 ? ' ' : ''}
        </span>
      ))}
    </As>
  );
}

/**
 * A row of silent clips. While the row is on screen the clips take turns:
 * one plays to its end, then the next one starts. The one under the mouse
 * always goes first. On a phone it is simply the one in view.
 */
export function useDeck(ids) {
  const [active, setActive] = useState(null);
  const s = useRef({ seen: new Map(), hover: null, last: null }).current;
  const io = useRef(null);
  const calm = useRef(false);

  const pick = after => {
    if (s.hover) return setActive((s.last = s.hover));
    if (calm.current) return setActive(null);
    const on = ids.filter(id => (s.seen.get(id) || 0) > 0.6);
    if (!on.length) return setActive(null);
    if (after == null && on.includes(s.last)) return setActive(s.last);
    const from = ids.indexOf(after ?? s.last);
    const next = [...ids.slice(from + 1), ...ids.slice(0, from + 1)].find(id => on.includes(id));
    s.last = next;
    setActive(next);
  };
  const pickRef = useRef(pick);
  pickRef.current = pick;

  useEffect(() => {
    calm.current = reduced() || !!navigator.connection?.saveData;
    io.current = new IntersectionObserver(es => {
      es.forEach(e => s.seen.set(e.target.dataset.clip, e.isIntersecting ? e.intersectionRatio : 0));
      pickRef.current();
    }, { threshold: [0, 0.3, 0.61, 0.8, 1] });
    document.querySelectorAll('[data-clip]').forEach(el => ids.includes(el.dataset.clip) && io.current.observe(el));
    return () => io.current.disconnect();
  }, []);

  const bind = id => ({
    'data-clip': id,
    onPointerEnter: e => { if (e.pointerType === 'mouse') { s.hover = id; pick(); } },
    onPointerLeave: () => { if (s.hover === id) { s.hover = null; pick(); } },
    onFocus: e => { if (e.target.matches(':focus-visible')) { s.hover = id; pick(); } },
    onBlur: () => { if (s.hover === id) { s.hover = null; pick(); } }
  });
  return { active, bind, ended: id => { if (s.hover === id) return true; pick(id); return s.last === id; } };
}

/** The picture, and over it the clip once it is really playing. */
export function Clip({ src, poster, alt, on, onEnded, children }) {
  const v = useRef(null);
  const bar = useRef(null);
  const [live, setLive] = useState(false);
  const [wanted, setWanted] = useState(false);

  useEffect(() => { if (on) setWanted(true); }, [on]);
  useEffect(() => {
    const el = v.current;
    if (!el || !wanted) return;
    if (on) el.play().catch(() => {});
    else { el.pause(); setLive(false); }
  }, [on, wanted]);
  useEffect(() => {
    if (!live) return;
    let f;
    const tick = () => {
      const el = v.current;
      if (el && bar.current && el.duration) bar.current.style.transform = `scaleX(${el.currentTime / el.duration})`;
      f = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(f);
  }, [live]);

  return (
    <div className="clip" data-live={live || undefined}>
      <img src={poster} alt={alt} loading="lazy" decoding="async" />
      {wanted && (
        <video ref={v} src={src} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1}
          onPlaying={() => setLive(true)}
          onEnded={e => { if (onEnded?.()) { e.target.currentTime = 0; e.target.play().catch(() => {}); } else { setLive(false); e.target.currentTime = 0; } }} />
      )}
      {children}
      <i className="clip-bar" aria-hidden="true"><b ref={bar} /></i>
    </div>
  );
}

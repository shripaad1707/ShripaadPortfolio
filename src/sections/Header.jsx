import { useEffect, useState } from 'react';
import { ME, NAV } from '../content.js';
import { Arrow } from './bits.jsx';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 60);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const esc = e => e.key === 'Escape' && setMenu(false);
    const wide = matchMedia('(min-width: 961px)');
    const shut = () => wide.matches && setMenu(false);
    addEventListener('keydown', esc);
    wide.addEventListener('change', shut);
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => { removeEventListener('keydown', esc); wide.removeEventListener('change', shut); document.documentElement.style.overflow = ''; window.__lenis?.start(); };
  }, [menu]);

  return (
    <header className="top" data-solid={solid || undefined} data-menu={menu || undefined}>
      <a className="brand" href="#top" onClick={() => setMenu(false)}><b>Sk</b><i /><span>{ME.name}</span></a>
      <nav className="pill nav" aria-label="Main">{NAV.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
      <a className="pill talk" href={ME.whatsapp} target="_blank" rel="noreferrer">Let’s Talk <Arrow /></a>
      <button className="burger" aria-expanded={menu} aria-controls="menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(m => !m)}><i /><i /></button>
      <div id="menu" className="menu" inert={!menu}>
        {[['Websites', '#websites'], ['AI automation', '#automation'], ['Video', '#video'], ['3D models', '#3d-models'], ['Apps', '#apps'], ['How I work', '#how-i-work'], ['Contact', '#contact']].map(([t, h]) => <a key={h} href={h} onClick={() => setMenu(false)}>{t}</a>)}
      </div>
    </header>
  );
}

import { useState } from 'react';
import { MODELS } from '../content.js';
import { Reveal } from '../lib/motion.jsx';
import { Arrow, Head } from './bits.jsx';

function Model({ name, kind, shots, site }) {
  const [on, setOn] = useState(0);
  return (
    <>
      <div className="stage">{shots.map(([src, alt], i) => <img key={src} src={src} alt={alt} aria-hidden={i !== on} data-on={i === on || undefined} loading="lazy" />)}</div>
      <div className="thumbs">{shots.map(([src, alt], i) => <button key={src} aria-label={alt} aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={e => e.pointerType === 'mouse' && setOn(i)}><img src={src} alt="" loading="lazy" /></button>)}</div>
      <div className="row"><h3>{name}</h3>{site && <a className="link" href={site} target="_blank" rel="noreferrer" aria-label={`Visit the ${name} website`}>Visit the site <Arrow /></a>}</div>
      <p>{kind}</p>
    </>
  );
}

export default function Models() {
  return (
    <section id="3d-models" className="tint">
      <div className="w">
        <Head title="3D models">I build your product once in Blender. After that you can have a photo from any angle, in any light, without booking a studio.</Head>
        <div className="two">{MODELS.map((m, i) => <Reveal key={m.name} delay={(i % 2) * 0.1}><Model {...m} /></Reveal>)}</div>
      </div>
    </section>
  );
}

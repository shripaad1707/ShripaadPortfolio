import { FLOW, ME, PACKAGES, PARTS, STEPS } from '../content.js';
import { Reveal } from '../lib/motion.jsx';
import { Chat } from './Automation.jsx';
import { Arrow, Head } from './bits.jsx';

const ask = name => `https://wa.me/917893155092?text=${encodeURIComponent(`Hi Shripaad, I'd like to know more about the "${name}" package.`)}`;

export default function How() {
  return (
    <section id="how-i-work" className="tint">
      <div className="w">
        <Head title="How I work">I make your product once in 3D, then use that same model in everything else. It saves time, and it all looks like one brand.</Head>
        <ol className="chain">
          {FLOW.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 0.08}>
              <div className="shot">{f.chat ? <Chat small /> : f.href ? <a href={f.href} target="_blank" rel="noreferrer"><img src={f.img} alt={f.alt} loading="lazy" /></a> : <img src={f.img} alt={f.alt} loading="lazy" />}</div>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
              {f.href && <a className="link" href={f.href} target="_blank" rel="noreferrer">See Lumino <Arrow /></a>}
            </Reveal>
          ))}
        </ol>

        <Reveal className="packs">
          <h3>Take one part, or the whole package</h3>
          <div className="pack pack-head" aria-hidden="true"><span /><span /><span className="parts">{PARTS.map(p => <i key={p}>{p}</i>)}</span><span /></div>
          {PACKAGES.map(p => (
            <div className="pack" key={p.name} data-best={p.best || undefined}>
              <b>{p.name}</b>
              <p>{p.text}</p>
              <span className="parts" role="img" aria-label={'Includes ' + PARTS.filter((_, i) => p.parts[i]).join(', ')}>{p.parts.map((on, i) => <i key={i} data-on={on || undefined}>{on ? <svg viewBox="0 0 16 12"><path d="M1.500 6.500 5.800 10.500 14.500 1.500" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}</i>)}</span>
              <a className="link" href={ask(p.name)} target="_blank" rel="noreferrer">Ask <span className="sr">about {p.name}</span><Arrow /></a>
            </div>
          ))}
        </Reveal>

        <div className="me">
          <Reveal>
            <p className="big-p">I plan, design and build every project myself, and use AI tools to get there faster. Nothing reaches you before I have checked it.</p>
            <p className="big-p">You always talk to me, the person who does the work, from the first message to launch.</p>
            <div className="who"><img src="img/me.webp" alt={ME.name} width="104" height="104" loading="lazy" /><span><b>{ME.name}</b>Hyderabad, India</span></div>
          </Reveal>
          <ol className="steps">{STEPS.map(([t, d], i) => <Reveal as="li" key={t} delay={i * 0.05}><i>{i + 1}</i><span><b>{t}</b>{d}</span></Reveal>)}</ol>
        </div>
      </div>
    </section>
  );
}

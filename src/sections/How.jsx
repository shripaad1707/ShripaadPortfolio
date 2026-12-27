import { FLOW, ME, STEPS } from '../content.js';
import { Reveal } from '../lib/motion.jsx';
import { Chat } from './Automation.jsx';
import { Arrow, Head } from './bits.jsx';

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

        <Reveal className="choose">
          <h3>It’s your choice</h3>
          <p>It can be just the product in 3D, a launch film, a launch website, or the complete launch with all of them together.</p>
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

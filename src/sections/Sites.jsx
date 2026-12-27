import { ME, SITES } from '../content.js';
import { Clip, Reveal, useDeck } from '../lib/motion.jsx';
import { Arrow, Head } from './bits.jsx';

const IDS = SITES.map(s => s.id);

export default function Sites() {
  const deck = useDeck(IDS);
  return (
    <section id="websites" className="tint">
      <div className="w">
        <Head title="Websites">Sites that show the product properly and make the next step obvious. All three are live. I made the brands up to show what I can do.</Head>
        <div className="two">
          {SITES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 0.1}>
              <a className="card" href={s.href} target="_blank" rel="noreferrer" {...deck.bind(s.id)}>
                <Clip src={s.clip} poster={s.poster} alt={`The ${s.name} website`} on={deck.active === s.id} onEnded={() => deck.ended(s.id)} />
                <span className="row"><h3>{s.name}</h3><span className="link">Visit the site <Arrow /></span></span>
                <p>{s.text}</p>
              </a>
            </Reveal>
          ))}
          <Reveal className="aside" delay={0.1}>
            <h3>What you get</h3>
            <p>Design, words, build and launch, all handled by me.</p>
            <p>A site that works as well on a phone as on a laptop.</p>
            <p>An enquiry form or WhatsApp button that reaches you straight away.</p>
            <a className="pill dark" href={ME.whatsapp} target="_blank" rel="noreferrer">Ask about a website <Arrow /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

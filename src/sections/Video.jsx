import { ADS, FILMS } from '../content.js';
import { Clip, Reveal, useDeck } from '../lib/motion.jsx';
import { Head, Play } from './bits.jsx';

const MAIN = [FILMS.vex, FILMS.relay];

export default function Video({ open }) {
  const deck = useDeck(MAIN.map(f => f.id));
  const ads = useDeck(ADS.map(a => a.id));
  return (
    <section id="video">
      <div className="w">
        <Head title="Video">Launch films for your website, and short vertical ads for Instagram and Facebook. Story, 3D, voice, music and edit included.</Head>
        <div className="two">
          {MAIN.map((f, i) => (
            <Reveal key={f.id} delay={i * 0.1}>
              <button className="card" onClick={() => open({ kind: 'film', ...f })} {...deck.bind(f.id)}>
                <Clip src={f.clip} poster={f.poster} alt={`A scene from the ${f.title} film`} on={deck.active === f.id} onEnded={() => deck.ended(f.id)}>
                  <span className="tag"><Play /> Play with sound, {f.time}</span>
                </Clip>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </button>
            </Reveal>
          ))}
        </div>
        <div className="ads">
          <Reveal className="ads-text">
            <h3>Short ads</h3>
            <p>Ten seconds each, with AI presenters and captions for people who watch without sound.</p>
            <p className="fine">Sample ads. The brands shown did not hire me.</p>
          </Reveal>
          {ADS.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.06}>
              <button className="card ad" aria-label={`Play with sound: ${a.title}`} onClick={() => open({ kind: 'film', title: a.title, src: a.clip, tall: true })} {...ads.bind(a.id)}>
                <Clip src={a.clip} poster={a.poster} alt="" on={ads.active === a.id} onEnded={() => ads.ended(a.id)} />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

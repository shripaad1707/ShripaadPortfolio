import { ADS, FILMS } from '../content.js';
import { Clip, Reveal, useDeck } from '../lib/motion.jsx';
import { Head, Play } from './bits.jsx';

const MAIN = [FILMS.nolen, FILMS.vex, FILMS.relay];
const IDS = [FILMS.vexon, ...MAIN].map(f => f.id);

function Film({ film, deck, open, wide }) {
  return (
    <button className={'card' + (wide ? ' wide' : '')} onClick={() => open({ kind: 'film', ...film })} {...deck.bind(film.id)}>
      <Clip src={film.clip} poster={film.poster} alt={`A scene from the ${film.title} film`} on={deck.active === film.id} onEnded={() => deck.ended(film.id)}>
        <span className="tag"><Play /> Play with sound, {film.time}</span>
      </Clip>
      <div>
        <h3>{film.title}</h3>
        <p>{film.text}</p>
        {film.more && <p>{film.more}</p>}
      </div>
    </button>
  );
}

export default function Video({ open }) {
  const deck = useDeck(IDS);
  const ads = useDeck(ADS.map(a => a.id));
  return (
    <section id="video">
      <div className="w">
        <Head title="Video">Launch films for your website, and short vertical ads for Instagram and Facebook. Story, 3D, voice, music and edit included.</Head>
        <Reveal className="newest"><Film film={FILMS.vexon} deck={deck} open={open} wide /></Reveal>
        <div className="three">
          {MAIN.map((f, i) => <Reveal key={f.id} delay={i * 0.1}><Film film={f} deck={deck} open={open} /></Reveal>)}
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

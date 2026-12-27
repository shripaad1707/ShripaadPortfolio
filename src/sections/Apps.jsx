import { Reveal } from '../lib/motion.jsx';
import { Arrow, Head } from './bits.jsx';

export default function Apps() {
  return (
    <section id="apps">
      <div className="w">
        <Head title="Apps">When a website or a workflow isn’t enough, I build the software. These two are mine, built with Python.</Head>
        <Reveal className="app">
          <div className="shot"><img src="img/apps/relay.webp" alt="Relay’s launch film: every app on your desktop" loading="lazy" /></div>
          <div>
            <h3>Relay AI</h3>
            <p>An assistant for your Windows computer. You say what you need, like “find last month’s invoice” or “reply to this email”, and Relay does it on the screen.</p>
            <p>It always asks before it sends or deletes anything.</p>
            <a className="link" href="https://relay-ai-ivory-chi.vercel.app/" target="_blank" rel="noreferrer">See Relay <Arrow /></a>
          </div>
        </Reveal>
        <Reveal className="app flip">
          <div className="pair"><div className="shot"><img src="img/apps/resto.webp" alt="The owner’s page in Resto, with visits, new guests and rewards" loading="lazy" /></div><div className="phone"><img src="img/apps/guest.webp" alt="What a guest sees on the phone" loading="lazy" /></div></div>
          <div>
            <h3>Resto</h3>
            <p>Helps a restaurant bring guests back. Guests scan a QR code to see the menu and collect stamps on a loyalty card, with no app to install.</p>
            <p>The owner sees who visited, who stopped coming and which rewards were used, and can turn a photo of a printed menu into an online one.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

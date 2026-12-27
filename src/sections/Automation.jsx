import { useRef } from 'react';
import { useInView } from 'motion/react';
import { CHAT, EMAILS, INVOICES } from '../content.js';
import { Reveal } from '../lib/motion.jsx';
import { Arrow, Head } from './bits.jsx';

export function Chat({ small }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const list = small ? [CHAT[0], ['bot', 'Here are some available slots for your site visit:', CHAT[1][2].slice(0, 2)]] : CHAT;
  return (
    <div className="chat" ref={ref} data-seen={seen || undefined}>
      {!small && <small>From a test chat</small>}
      {list.map(([who, text, more], i) => <p key={i} className={who} style={{ '--i': i }}>{text}{more?.map(m => <span key={m}>{m}</span>)}</p>)}
    </div>
  );
}

function Flow({ src, alt, w, h, light, open }) {
  return (
    <button className={'flow' + (light ? ' light' : '')} onClick={() => open({ kind: 'image', title: alt, src, w, h, light })}>
      <img src={src} alt={alt} width={w} height={h} loading="lazy" />
      <span className="zoom">Open full size</span>
    </button>
  );
}

export default function Automation({ open }) {
  return (
    <section id="automation" className="night">
      <div className="w">
        <Head title="AI automation">I connect the tools you already use with n8n and Zapier, so routine work gets done without you. The examples run on test data.</Head>
        <Reveal className="lead">
          <Flow open={open} src="img/flows/wa.webp" alt="The WhatsApp assistant’s workflow in n8n" w={1376} h={584} />
          <Chat />
        </Reveal>
        <Reveal className="under">
          <h3>WhatsApp assistant</h3>
          <p>Answers property questions, offers free times from your calendar, books the visit and follows up with people who go quiet.</p>
        </Reveal>
        <div className="two">
          <Reveal>
            <Flow open={open} src="img/flows/em.webp" alt="The email lead assistant’s workflow in n8n" w={1104} h={330} />
            <h3>Email lead assistant</h3>
            <p>Reads new enquiries, marks them hot, warm or cold, and replies. If it isn’t sure, it asks a person first.</p>
            <ul className="list">{EMAILS.map(([a, b, c]) => <li key={a}><span>{a}</span><b data-heat={b}>{b}</b><span>{c}</span></li>)}</ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Flow open={open} light src="img/flows/in.webp" alt="The invoice assistant’s workflow in n8n" w={770} h={186} />
            <h3>Invoice assistant</h3>
            <p>Takes deals from a Google Sheet, makes each invoice as a PDF, emails it to the client and updates the sheet.</p>
            <ul className="list inv">{INVOICES.map(r => <li key={r[0]}>{r.map(x => <span key={x}>{x}</span>)}</li>)}</ul>
          </Reveal>
        </div>
        <a className="pill lime" href="work/ai-automation-projects.pdf" target="_blank" rel="noreferrer">See all three in detail (PDF) <Arrow /></a>
      </div>
    </section>
  );
}

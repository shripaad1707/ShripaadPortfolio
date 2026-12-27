import { ME } from '../content.js';
import { Lines, Reveal } from '../lib/motion.jsx';
import { Arrow } from './bits.jsx';

export default function Contact() {
  return (
    <section id="contact" className="night end">
      <div className="w">
        <div className="end-in">
          <Lines lines={['What do you want', 'to build?']} />
          <Reveal>
            <p>Send a few lines about your product or your problem. I’ll tell you what I’d do and what it would cost.</p>
            <div className="hero-do"><a className="pill lime" href={ME.whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp <Arrow /></a><a className="pill" href={`mailto:${ME.email}`}>Email me</a></div>
          </Reveal>
        </div>
        <footer>
          <span>{ME.name}, Hyderabad</span>
          <a href={`mailto:${ME.email}`}>{ME.email}</a>
          <span className="social"><a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={ME.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a></span>
        </footer>
      </div>
    </section>
  );
}

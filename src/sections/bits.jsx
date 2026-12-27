import { Lines, Reveal } from '../lib/motion.jsx';

export const Arrow = () => <svg className="arrow" viewBox="0 0 20 14" aria-hidden="true"><path d="M1 7h17M12.5 1.5 18 7l-5.500 5.500" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Play = () => <span className="play" aria-hidden="true"><svg viewBox="0 0 12 14"><path d="M1 1.200v11.600L11.200 7z" fill="currentColor" stroke="currentColor" strokeWidth="1.200" strokeLinejoin="round" /></svg></span>;

export function Head({ title, children }) {
  return (
    <div className="head">
      <Lines lines={[title]} />
      <Reveal as="p" delay={0.1}>{children}</Reveal>
    </div>
  );
}

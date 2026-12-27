import { useEffect, useRef } from 'react';

/** Films with sound, and workflows at full size. */
export default function Viewer({ view, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (view && !d.open) { d.showModal(); window.__lenis?.stop(); }
    if (!view && d.open) d.close();
    if (!view) window.__lenis?.start();
  }, [view]);
  return (
    <dialog ref={ref} className="viewer" aria-label={view?.title} onClose={close} onClick={e => e.target === ref.current && close()} data-lenis-prevent>
      {view && (
        <div className={view.kind + (view.tall ? ' tall' : '')}>
          <button className="shut" onClick={close} aria-label="Close" autoFocus><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" /></svg></button>
          {view.kind === 'film'
            ? <video src={view.src} controls autoPlay playsInline>{view.captions && <track kind="captions" src={view.captions} srcLang="en" label="English" />}</video>
            : <div className={'pan' + (view.light ? ' light' : '')}><img src={view.src} alt={view.title} width={view.w} height={view.h} /></div>}
        </div>
      )}
    </dialog>
  );
}

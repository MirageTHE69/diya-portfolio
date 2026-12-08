'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [['Work', '/work'], ['About', '/about'], ['Skills', '/skills'], ['Contact', '/contact']];

export function Navigation() {
  const path = usePathname();
  return <header className="site-header"><div className="wrap">
    <Link href="/" className="brand" aria-label="Diya Patel home"><span aria-hidden="true">✳</span> DIYA PATEL</Link>
    <nav aria-label="Main navigation">{links.map(([label, href]) =>
      <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
    )}</nav>
  </div></header>;
}

export function Splash() {
  const [visible, setVisible] = useState(false);
  const started = useRef(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (!started.current && sessionStorage.getItem('diya-intro')) return;
      sessionStorage.setItem('diya-intro', 'seen');
    } catch {}
    started.current = true;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 1600);
    return () => clearTimeout(timer);
  }, []);
  return visible && <div className="splash" aria-hidden="true">
    <div className="splash-print">
      <span>✳</span>
      <strong>Diya <em>Patel.</em></strong>
      <p className="eyebrow">VISUAL COMMUNICATION DESIGN</p>
    </div>
  </div>;
}

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight - 24) return;
    element.dataset.pending = 'true';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      delete element.dataset.pending;
      observer.disconnect();
    }, { rootMargin: '0px 0px -24px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={'reveal ' + className} style={{ '--reveal-delay': `${delay}ms` }}>{children}</div>;
}

export function Gallery({ items }) {
  const dialog = useRef(null);
  const opener = useRef(null);
  const [active, setActive] = useState(null);

  function open(index, event) {
    opener.current = event.currentTarget;
    setActive(index);
    dialog.current.showModal();
  }

  function step(offset) {
    setActive(index => (index + offset + items.length) % items.length);
  }

  const project = active === null ? null : items[active];
  return <>
    <div className="gallery">
      {items.map(([title, kind, year, image], index) =>
        <Reveal key={image} delay={(index % 3) * 95}>
          <button className="art-card" onClick={event => open(index, event)} aria-label={'Preview ' + title}>
            <span className="art-stage"><img src={'/art/' + image} alt="" loading="lazy" /></span>
            <span className="card-title">{title}<span aria-hidden="true">↗</span></span>
            <span className="card-meta">{kind} <span>{year}</span></span>
          </button>
        </Reveal>
      )}
    </div>
    <dialog ref={dialog} className="viewer" aria-label={project?.[0] || 'Artwork preview'}
      onClose={() => { setActive(null); opener.current?.focus(); }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}>
      <div className="viewer-inner">
        <button className="close-viewer" onClick={() => dialog.current.close()} aria-label="Close preview" autoFocus>×</button>
        {project && <>
          <img src={'/art/' + project[3]} alt={project[0]} />
          <div className="viewer-caption">
            <button onClick={() => step(-1)} aria-label="Previous project">←</button>
            <p aria-live="polite">{project[0]} <small>{active + 1} / {items.length}</small></p>
            <button onClick={() => step(1)} aria-label="Next project">→</button>
          </div>
        </>}
      </div>
    </dialog>
  </>;
}

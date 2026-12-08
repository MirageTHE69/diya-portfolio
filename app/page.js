import Link from 'next/link';
import { Gallery, Reveal } from './interactions';
import { projects } from './content';

export default function Home() {
  return <>
    <section className="cover">
      <div className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dot" /> VISUAL COMMUNICATION DESIGNER</p>
          <h1>I make<br /><em>loud</em> visuals<span>.</span></h1>
          <p className="intro">Hi, I’m Diya Patel. I tell stories through posters, illustration, and a little creative experimentation.</p>
          <Link href="/work" className="pill">Explore my work <span aria-hidden="true">↗</span></Link>
        </div>
        <figure className="hero-art">
          <div className="poster">
            <div className="poster-sheet"><img src="/art/art-deco.png" alt="The Mystery of Art Deco editorial poster by Diya Patel" fetchPriority="high" /></div>
            <span className="seal" aria-hidden="true">✳</span>
          </div>
          <figcaption><span>THE MYSTERY OF ART DECO</span><span>EDITORIAL POSTER · 2026</span></figcaption>
        </figure>
        <a className="scroll-link eyebrow" href="#selected-work"><span aria-hidden="true">↓</span> Scroll to selected work</a>
      </div>
    </section>
    <div className="discipline"><div className="wrap"><span>POSTER DESIGN</span><b>✳</b><span>VISUAL STORYTELLING</span><b>✳</b><span>ILLUSTRATION</span><b>✳</b><span>CREATIVE DIRECTION</span></div></div>
    <section id="selected-work" className="wrap section featured">
      <Reveal className="section-head"><h2>Selected <em>work.</em></h2><Link href="/work" className="text-link">View all {projects.length} projects ↗</Link></Reveal>
      <Gallery items={[projects[7], projects[3], projects[6]]} />
    </section>
    <section className="about-band"><Reveal className="wrap about-preview">
      <figure><img src="/art/diya.jpeg" alt="Diya Patel" loading="lazy" /></figure>
      <div><p className="eyebrow">BEHIND THE WORK</p><h2>Design is how it <em>connects.</em></h2><p className="intro">I’m a Visual Communication Design student exploring where visual storytelling, content, and creative strategy meet.</p><Link href="/about" className="text-link">More about me ↗</Link></div>
    </Reveal></section>
  </>;
}

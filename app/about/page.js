import Link from 'next/link';
import { Reveal } from '../interactions';

export const metadata = { title: 'About' };

export default function About() {
  return <section className="wrap section subpage">
    <p className="eyebrow">ABOUT ME</p><h1>Hi, I’m <em>Diya.</em></h1>
    <div className="bio">
      <figure><img src="/art/diya.jpeg" alt="Portrait of Diya Patel" /><figcaption>DIYA PATEL · VISUAL COMMUNICATION DESIGN</figcaption></figure>
      <Reveal className="bio-copy">
        <h2>Turning ideas into visual stories.</h2>
        <p>I’m a Visual Communication Design student interested in creating meaningful digital experiences. I bring ideas to life through a blend of creativity and strategy, especially in visual storytelling, content creation, and design.</p>
        <p>I care about how design connects and communicates. I also use AI tools to explore creative directions and iterate faster as part of my Adobe workflow.</p>
        <p>I’m always learning and experimenting, especially with posters, type, and color.</p>
        <Link href="/skills" className="text-link">What I do ↗</Link>
      </Reveal>
    </div>
  </section>;
}

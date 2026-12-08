import Link from 'next/link';
import { Navigation, Splash } from './interactions';
import { email } from './content';
import './style.css';

export const metadata = {
  title: { default: 'Diya Patel — Visual Communication Design', template: '%s — Diya Patel' },
  description: 'Posters, illustration, conceptual photography and visual storytelling by Diya Patel.',
};

export default function Layout({ children }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <Splash />
    <Navigation />
    <main id="main">{children}</main>
    <footer className="footer"><div className="wrap">
      <p className="eyebrow">DIYA PATEL · VISUAL COMMUNICATION DESIGN</p>
      <h2>Let’s make<br />something <em>loud.</em></h2>
      <a className="footer-email" href={'mailto:' + email}>{email} ↗</a>
      <div className="footer-end"><span>© 2026 Diya Patel</span><Link href="/">Back to home ↑</Link></div>
    </div></footer>
  </body></html>;
}

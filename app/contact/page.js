import { email } from '../content';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return <section className="wrap section subpage contact">
    <p className="eyebrow">CONTACT</p><h1>Say <em>hi.</em></h1>
    <p className="intro">I’d love to chat about design, hear your feedback, or get a kind word. I’m currently focused on sharing my work and am unavailable for client projects.</p>
    <a className="pill" href={'mailto:' + email}>{email} <span>↗</span></a>
  </section>;
}

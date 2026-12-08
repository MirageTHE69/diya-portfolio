import { Gallery } from '../interactions';
import { projects } from '../content';

export const metadata = { title: 'Work' };

export default function Work() {
  return <section className="wrap section subpage">
    <p className="eyebrow">THE PORTFOLIO · 10 PROJECTS</p>
    <h1>Selected <em>work.</em></h1>
    <p className="intro">A growing pile of posters, portraits, and experiments, all made with care.</p>
    <Gallery items={projects} />
  </section>;
}

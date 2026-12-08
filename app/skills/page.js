import { Reveal } from '../interactions';

export const metadata = { title: 'Skills' };

const skills = [
  ['Visual Storytelling', 'Turning ideas into image-led narratives through posters, sequences, and editorial spreads.'],
  ['Poster & Editorial Design', 'Bold type, layered grids, and expressive layouts inspired by zines and magazine craft.'],
  ['Illustration & Portraits', 'Warm vector illustrations of people, places, and small moments.'],
  ['Content Creation', 'Crafting visual and written content for digital platforms with intent and tone.'],
  ['AI-Assisted Workflow', 'Using AI tools to brainstorm, iterate faster, and explore creative directions.'],
  ['Concept & Direction', 'Finding the central idea before developing the visuals.'],
];

const tools = ['Photoshop', 'Illustrator', 'Canva', 'Fresco', 'Lightroom', 'Procreate', 'Midjourney', 'ChatGPT', 'After Effects'];

export default function Skills() {
  return <section className="wrap section subpage">
    <p className="eyebrow">SKILLS</p><h1>What I <em>do.</em></h1>
    <p className="intro">A toolkit built around storytelling and play.</p>
    <div className="skill-grid">{skills.map(([title, description]) => <Reveal key={title} className="skill"><h2>{title}</h2><p>{description}</p></Reveal>)}</div>
    <Reveal className="toolkit"><h2>Tools of the trade</h2><ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul></Reveal>
  </section>;
}

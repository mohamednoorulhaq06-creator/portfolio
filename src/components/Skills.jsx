import { SectionHeading } from './Shared'

export default function Skills({ skills }) {
  return <section id="skills" className="section container split-section" aria-labelledby="skills-title">
    <SectionHeading eyebrow="Capabilities" title="Technical skills" id="skills-title" />
    <dl className="skills-list">{skills.map(skill => <div className="skill-row" key={skill.category}>
      <dt>{skill.category}</dt><dd>{skill.items.join(' · ')}</dd>
    </div>)}</dl>
  </section>
}

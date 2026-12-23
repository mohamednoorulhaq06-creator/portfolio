import { Award } from 'lucide-react'
import { SectionHeading } from './Shared'

export default function Achievements({ achievements }) {
  if (!achievements.length) return null
  return <section className="section container split-section" aria-labelledby="achievements-title">
    <SectionHeading eyebrow="Recognition" title="Achievements" id="achievements-title" />
    <div>{achievements.map(item => <article className="recognition-card" key={item.title}>
      <Award size={22} className="accent" aria-hidden="true" />
      <p className="eyebrow">{item.date}</p><h3>{item.title}</h3>
      <p className="muted">{item.organization}</p><p>{item.description}</p>
    </article>)}</div>
  </section>
}

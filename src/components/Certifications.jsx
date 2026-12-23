import { ArrowUpRight } from 'lucide-react'
import { ExternalLink, SectionHeading } from './Shared'

export default function Certifications({ certifications }) {
  if (!certifications.length) return null
  return <section className="section container split-section" aria-labelledby="certifications-title">
    <SectionHeading eyebrow="Continued learning" title="Certifications" id="certifications-title" />
    <ul className="cert-list">{certifications.map(item => <li key={item.title}>
      <div><h3>{item.title}</h3><p className="muted">{item.issuer}</p></div>
      {item.url && <ExternalLink href={item.url} className="text-link" label={`View ${item.title} certificate`}><ArrowUpRight size={18} aria-hidden="true" /></ExternalLink>}
    </li>)}</ul>
  </section>
}

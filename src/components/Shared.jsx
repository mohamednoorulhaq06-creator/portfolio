import { ArrowUpRight, CodeXml, BriefcaseBusiness } from 'lucide-react'

export function ExternalLink({ href, children, className = '', label }) {
  if (!href) return null
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}</a>
}

export function SocialLinks({ links }) {
  return <div className="social-links">
    {links.github && <ExternalLink href={links.github}><CodeXml size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" /></ExternalLink>}
    {links.linkedin && <ExternalLink href={links.linkedin}><BriefcaseBusiness size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></ExternalLink>}
  </div>
}

export function SectionHeading({ eyebrow, title, id, children }) {
  return <div className="section-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id}>{title}</h2>
    {children}
  </div>
}

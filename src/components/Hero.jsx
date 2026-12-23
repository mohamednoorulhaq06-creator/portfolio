import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { SocialLinks } from './Shared'

export default function Hero({ data }) {
  return <section id="top" className="hero container" aria-labelledby="hero-title">
    <div className="hero-main">
      <div className="availability"><span className="status-dot" />{data.status}</div>
      <h1 id="hero-title">{data.name.split(' ')[0]}<br />{data.name.split(' ').slice(1).join(' ').replace(/\.$/, '')}<span className="accent">.</span></h1>
      <p className="hero-title">{data.title}</p>
      <p className="hero-intro">{data.introduction}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
        {data.resume && <a className="button button-secondary" href={data.resume} download="Mohamed-Noorul-Haq-Resume.pdf">Download resume <Download size={17} aria-hidden="true" /></a>}
      </div>
      <SocialLinks links={data.links} />
    </div>
    <aside className="academic-card" aria-label="Academic summary">
      <div className="card-topline"><span className="eyebrow">Academic profile</span><ArrowUpRight size={18} aria-hidden="true" /></div>
      <p className="academic-degree">{data.education.degree}</p>
      <p className="academic-school">{data.education.institution}</p>
      <div className="academic-stats">
        <div><span className="stat-label">CGPA</span><strong>{data.cgpa}</strong></div>
        <div><span className="stat-label">Graduation</span><strong>{data.graduation}</strong></div>
      </div>
      <p className="academic-location"><MapPin size={16} aria-hidden="true" />{data.location}</p>
    </aside>
  </section>
}

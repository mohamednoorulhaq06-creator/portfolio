import { ArrowUpRight, CodeXml } from 'lucide-react'
import { ExternalLink, SectionHeading } from './Shared'

function ProjectCard({ project, featured = false }) {
  return <article className={`project-card ${featured ? 'featured-project' : ''}`}>
    <div className="project-copy">
      <p className="eyebrow">{featured ? `Featured project · ${project.category}` : project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      {project.detail && <p className="project-detail">{project.detail}</p>}
      {project.contribution && <p className="project-detail"><strong>My contribution</strong> · {project.contribution}</p>}
      <ul className="tags" aria-label="Technologies">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
      {project.repository && <ExternalLink href={project.repository} className="text-link"><CodeXml size={16} aria-hidden="true" /> View repository <ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>}
    </div>
    {project.metrics && <div className="metrics-panel">
      <p className="eyebrow">Model evaluation</p>
      <p className="metric-model">{project.metricNote}</p>
      {project.metrics.map(metric => <div className="metric" key={metric.label}>
        <strong>{metric.value}</strong><span>{metric.label}</span>
      </div>)}
    </div>}
  </article>
}

export default function Projects({ projects }) {
  if (!projects.length) return null
  return <section id="projects" className="section container" aria-labelledby="projects-title">
    <SectionHeading eyebrow="Selected work" title="Projects" id="projects-title" />
    <div className="project-list">
      <ProjectCard project={projects[0]} featured />
      <div className="secondary-projects">{projects.slice(1).map(project => <ProjectCard key={project.name} project={project} />)}</div>
    </div>
  </section>
}

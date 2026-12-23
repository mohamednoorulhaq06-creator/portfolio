import { ArrowUpRight, Mail } from 'lucide-react'
import { SocialLinks } from './Shared'

export default function Contact({ data }) {
  return <section id="contact" className="contact-section" aria-labelledby="contact-title">
    <div className="container contact-inner">
      <div><p className="eyebrow">Get in touch</p><h2 id="contact-title">Let’s connect<span className="accent">.</span></h2>
        <p className="lead">Open to AI, ML and Data Science internship opportunities.</p></div>
      <div className="contact-actions"><a className="button button-primary" href={`mailto:${data.email}`}><Mail size={17} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="email-address" href={`mailto:${data.email}`}>{data.email}</a>
        <SocialLinks links={data.links} />
      </div>
    </div>
  </section>
}

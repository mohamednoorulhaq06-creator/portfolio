import { SectionHeading } from './Shared'

export default function About({ data }) {
  return <section id="about" className="section container split-section" aria-labelledby="about-title">
    <SectionHeading eyebrow="Introduction" title="About me" id="about-title" />
    <div className="about-content">
      <p className="lead">{data.about}</p>
      <div className="education-line">
        <p className="eyebrow">Education</p>
        <h3>{data.education.degree}</h3>
        <p>{data.education.institution}, {data.education.location}</p>
      </div>
    </div>
  </section>
}

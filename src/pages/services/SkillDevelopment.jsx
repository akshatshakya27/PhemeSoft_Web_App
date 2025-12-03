import React from 'react'
import { Link } from 'react-router-dom'

export default function SkillDevelopment() {
  const programs = [
    {
      title: 'Center of Excellence',
      path: '/services/skill-development/center-of-excellence',
      description: 'Establish world-class training centers'
    },
    {
      title: 'Capability Development',
      path: '/services/skill-development/capability-development',
      description: 'Build organizational capabilities'
    },
    {
      title: 'Skill Park',
      path: '/services/skill-development/skill-park',
      description: 'Comprehensive skill development ecosystems'
    }
  ]

  return (
    <div className="page-service-detail">
      <article className="page-content">
        <header className="entry-header">
          <h1 className="entry-title">Skill Development</h1>
        </header>
        <div className="entry-content">
          <div className="service-image-section" style={{textAlign: 'center', margin: '2rem 0'}}>
            <img src="/wp-content/uploads/2022/10/certificate-icon-achievement-award-diploma-symbol-vector-23403661-1-244x300.jpg" alt="Skill Development" style={{maxWidth: '200px', height: 'auto'}} />
          </div>
          <div className="service-detail">
            <h2>Comprehensive Skill Development Programs</h2>
            <p>
              Our Skill Development services address the critical skills gap by providing 
              comprehensive programs that prepare individuals for the demands of the modern workforce.
            </p>
            
            <h3>Our Programs</h3>
            <div className="programs-grid">
              {programs.map((program, index) => (
                <div key={index} className="program-card">
                  <h4>{program.title}</h4>
                  <p>{program.description}</p>
                  <Link to={program.path} className="program-link">Learn More →</Link>
                </div>
              ))}
            </div>

            <h3>Our Approach</h3>
            <p>
              We combine industry best practices with innovative teaching methods to create 
              skill development programs that deliver measurable results and lasting impact.
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}

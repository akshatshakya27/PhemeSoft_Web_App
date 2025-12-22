import React from 'react'
import { Link } from 'react-router-dom'

export default function Services() {
  const services = [
    { 
      name: 'Rich Content', 
      path: '/services/rich-content', 
      description: 'Create engaging, interactive educational content' 
    },
    { 
      name: 'Skill Development', 
      path: '/services/skill-development', 
      description: 'Comprehensive skill development programs and solutions',
      subServices: [
        'Center of Excellence',
        'Capability Development',
        'Skill Park'
      ]
    }
  ]

  return (
    <div className="page-services">
      <article className="page-content">
        <header className="entry-header">
          <h1 className="entry-title">Our Services</h1>
        </header>
        <div className="entry-content">
          <div className="services-intro">
            <h2>Empowering Education Through Innovation</h2>
            <p>Discover our comprehensive range of services designed to enhance educational outcomes and workforce development.</p>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                {service.subServices && (
                  <ul className="sub-services">
                    {service.subServices.map((sub, idx) => (
                      <li key={idx}>{sub}</li>
                    ))}
                  </ul>
                )}
                <Link to={service.path} className="service-link">Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

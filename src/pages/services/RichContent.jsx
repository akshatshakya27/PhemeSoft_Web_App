import React from 'react'

export default function RichContent() {
  return (
    <div className="page-service-detail">
      <article className="page-content">
        <header className="entry-header">
          <h1 className="entry-title">Rich Content</h1>
        </header>
        <div className="entry-content">
          <div className="service-image-section" style={{textAlign: 'center', margin: '2rem 0'}}>
            <img src="/wp-content/uploads/2022/09/Capture-3-removebg-preview-1.png" alt="Rich Content" style={{maxWidth: '300px', height: 'auto'}} />
          </div>
          <div className="service-detail">
            <h2>Create Engaging Interactive Educational Content</h2>
            <p>
              Our Rich Content service helps educational institutions and organizations create 
              compelling, interactive learning materials that engage students and improve retention.
            </p>
            
            <h3>What We Offer</h3>
            <ul>
              <li>Interactive multimedia content development</li>
              <li>Gamification of learning materials</li>
              <li>Video production and editing</li>
              <li>3D simulations and virtual experiences</li>
              <li>Accessibility-compliant content</li>
            </ul>

            <h3>Why Choose Our Rich Content Service</h3>
            <p>
              With our expertise in educational technology and content creation, we deliver 
              materials that not only educate but also inspire and engage learners at all levels.
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}

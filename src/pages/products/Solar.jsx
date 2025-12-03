import React from 'react'

export default function Solar() {
  return (
    <div className="page-product-detail">
      <article className="page-content">
        <header className="entry-header">
          <h1 className="entry-title">SOLAR</h1>
        </header>
        <div className="entry-content">
          <div className="product-image-section" style={{textAlign: 'center', margin: '2rem 0'}}>
            <img src="/wp-content/uploads/2022/11/download-removebg-preview.png" alt="SOLAR" style={{maxWidth: '400px', height: 'auto'}} />
          </div>
          <div className="product-detail">
            <h2>Smart Learning and Resource Management</h2>
            <p>
              SOLAR (Smart Online Learning And Resource management) is an integrated platform that 
              combines learning management with resource optimization for educational institutions.
            </p>
            
            <h3>Key Features</h3>
            <ul>
              <li>Comprehensive course management</li>
              <li>Resource allocation and tracking</li>
              <li>Student performance analytics</li>
              <li>Automated scheduling</li>
              <li>Mobile-friendly interface</li>
            </ul>

            <h3>Benefits</h3>
            <p>
              Optimize educational resource utilization while providing a superior learning 
              experience for students and educators alike.
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}

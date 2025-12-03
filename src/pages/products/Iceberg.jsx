import React from 'react'

export default function Iceberg() {
  return (
    <div className="page-product-detail">
      <article className="page-content">
        <header className="entry-header">
          <h1 className="entry-title">Iceberg</h1>
        </header>
        <div className="entry-content">
          <div className="product-image-section" style={{textAlign: 'center', margin: '2rem 0'}}>
            <img src="/wp-content/uploads/2022/09/Capture-1__2_-removebg-preview.png" alt="Iceberg" style={{maxWidth: '400px', height: 'auto'}} />
          </div>
          <div className="product-detail">
            <h2>Comprehensive Data Management System</h2>
            <p>
              Iceberg is a powerful data management system that provides deep insights and 
              analytics while maintaining data security and integrity.
            </p>
            
            <h3>Key Features</h3>
            <ul>
              <li>Advanced data analytics</li>
              <li>Secure data storage</li>
              <li>Real-time reporting dashboards</li>
              <li>Data visualization tools</li>
              <li>Compliance and audit trails</li>
            </ul>

            <h3>Benefits</h3>
            <p>
              Unlock the full potential of your data with comprehensive management tools 
              that provide actionable insights and maintain the highest security standards.
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}

import React from 'react'
import { Link } from 'react-router-dom'

export default function Products() {
  const products = [
    { name: 'Knowbots', path: '/products/knowbots', description: 'Intelligent knowledge management system' },
    { name: 'ILab', path: '/products/ilab', description: 'Interactive learning platform' },
    { name: 'Smartbots', path: '/products/smartbots', description: 'AI-powered automation solutions' },
    { name: 'Vconnect', path: '/products/vconnect', description: 'Virtual connectivity platform' },
    { name: 'SOLAR', path: '/products/solar', description: 'Smart learning and resource management' },
    { name: 'Iceberg', path: '/products/iceberg', description: 'Comprehensive data management system' }
  ]

  return (
    <div className="page-products">
      <article className="page-content">
        <header className="entry-header">
          <h1 className="entry-title">Our Products</h1>
        </header>
        <div className="entry-content">
          <div className="products-intro">
            <h2>Innovation in Education Technology</h2>
            <p>Explore our suite of cutting-edge products designed to transform education and skill development.</p>
          </div>
          
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={index} className="product-card">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <Link to={product.path} className="product-link">Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

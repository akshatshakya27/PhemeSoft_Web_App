import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Layout({ children }) {
  const location = useLocation()
  
  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <div className="site-wrapper">
      {/* Header */}
      <header id="masthead" className="site-header">
        <div className="ast-primary-header-bar main-header-bar">
          <div className="ast-container">
            <div className="ast-flex main-header-container">
              {/* Logo */}
              <div className="site-branding">
                <Link to="/" className="custom-logo-link">
                  <img 
                    src="/wp-content/uploads/2022/logo.png" 
                    alt="Pheme Software" 
                    className="custom-logo"
                  />
                </Link>
              </div>

              {/* Desktop Navigation */}
              <nav className="site-navigation desktop-nav">
                <ul className="main-header-menu">
                  <li className={isActive('/') ? 'current-menu-item' : ''}>
                    <Link to="/">Home</Link>
                  </li>
                  <li className={isActive('/about') ? 'current-menu-item' : ''}>
                    <Link to="/about">About Us</Link>
                  </li>
                  <li className="menu-item-has-children">
                    <Link to="/products">Products</Link>
                    <ul className="sub-menu">
                      <li><Link to="/products/knowbots">Knowbots</Link></li>
                      <li><Link to="/products/ilab">ILab</Link></li>
                      <li><Link to="/products/smartbots">Smartbots</Link></li>
                      <li><Link to="/products/vconnect">Vconnect</Link></li>
                      <li><Link to="/products/solar">SOLAR</Link></li>
                      <li><Link to="/products/iceberg">Iceberg</Link></li>
                    </ul>
                  </li>
                  <li className="menu-item-has-children">
                    <Link to="/services">Services</Link>
                    <ul className="sub-menu">
                      <li><Link to="/services/rich-content">Rich Content</Link></li>
                      <li className="menu-item-has-children">
                        <Link to="/services/skill-development">Skill Development</Link>
                        <ul className="sub-menu">
                          <li><Link to="/services/skill-development/center-of-excellence">Center of Excellence</Link></li>
                          <li><Link to="/services/skill-development/capability-development">Capability Development</Link></li>
                          <li><Link to="/services/skill-development/skill-park">Skill Park</Link></li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                  <li className={isActive('/contact') ? 'current-menu-item' : ''}>
                    <Link to="/contact">Contact Us</Link>
                  </li>
                </ul>
              </nav>

              {/* Mobile Menu Toggle */}
              <button className="mobile-menu-toggle" aria-label="Toggle Menu">
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div id="content" className="site-content">
        <div className="ast-container">
          <div id="primary" className="content-area primary">
            <main id="main" className="site-main">
              {children}
            </main>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="site-footer">
        <div className="ast-container">
          <div className="footer-grid">
            <div className="footer-widget">
              <h4>About Us</h4>
              <h5>Pheme Software Pvt Ltd</h5>
              <p>To be an enabler of education transformation and creator of software that matters to the educators, educated, and industry.</p>
              <div className="social-links">
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
                <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
              </div>
            </div>
            <div className="footer-widget">
              <h4>Contact Us</h4>
              <p><strong>Call Us:</strong> 080 4140 0440</p>
              <p><strong>Email:</strong> info@phemesoft.com</p>
              <p><strong>Address:</strong> #577, 1st floor, 11th main, 5th block, Jayanagar, Bangalore – 560041</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; All Rights Reserved Pheme Software Pvt Ltd</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

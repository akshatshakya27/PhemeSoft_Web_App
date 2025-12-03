import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CountUp from '../components/CountUp'
import slide1 from '/wp-content/uploads/2022/08/StockSnap_KPVOIKEPSG-scaled.jpg'
import slide2 from '/wp-content/uploads/2022/08/bg-09-free-img.jpg'

export default function Home() {
  // two images stored in public/wp-content/uploads/2022/08
  const slides = [slide1, slide2]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, 3000) // each image stays for 3 seconds
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <div className="page-home">
      <article className="page-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div
            className="hero-slider"
            style={{ transform: `translateX(-${current * 100}%)` }}
            aria-hidden="false"
          >
            {slides.map((src, i) => (
              <div
                key={i}
                className="hero-slide"
                style={{ backgroundImage: `url(${src})` }}
                role="img"
                aria-label={`Hero slide ${i + 1}`}
              />
            ))}
          </div>

          {/* keep overlay to preserve original darkening used previously */}
          <div className="hero-overlay" />

          <div className="hero-content">
            <h1 className="hero-title">Phemesoft</h1>
            <p className="hero-subtitle">
              "Studies have identified a significant 'skills gap' between what students are currently being taught 
              and the skills employers are seeking in today's global economy. Our children must be better prepared"
            </p>
            <Link to="/about" className="hero-btn">Read More</Link>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="home-section highlights-section">
          <div className="section-content">
            <h2 className='highlights-h2'>Highlights</h2>
            <p className="highlights-intro">
              Pheme Software is an eduTech company founded in 2013 by an industry veteran with <b>35+ years of experience.</b><br/>
              Phemesoft is a Start-up India company, an MSME focusing on creating educational software, content, and delivery. 
              We are the premier partner of <b>IBM</b> and one of the <b>Microsoft sales partners.</b>
            </p>
            <div className="stats-grid">
              <div className="stat-item">
                <h3 className="stat-number"><CountUp to={250} duration={2} />+</h3>
                <p>Technology and Industry Subject Content</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number"><CountUp to={20000} duration={0.5} separator="," />+</h3>
                <p>Hours of Training Conducted on the latest technology tools</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number"><CountUp to={21} duration={2} />+</h3>
                <p>Emerging Technology and Industry areas covered</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number"><CountUp to={150} duration={2} />+</h3>
                <p>SME/Industry experts empanelled</p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Overview */}
        <section className="home-section products-overview">
          <div className="section-content">
            <h2 className="Products">Our Products</h2>
            <div className="products-grid">
              <div className="product-item">
                <div className="product-image">
                  <img src="/wp-content/uploads/2022/09/Knowbots_logo_banner-removebg-preview.png" alt="Knowbots" />
                </div>
                <h3>Knowbots</h3>
                <p>Intelligent knowledge management system</p>
                <Link to="/products/knowbots">Learn More →</Link>
              </div>
              <div className="product-item">
                <div className="product-image">
                  <img src="/wp-content/uploads/2022/09/Capture-5-removebg-preview.png" alt="ILab" />
                </div>
                <h3>ILab</h3>
                <p>Interactive learning platform</p>
                <Link to="/products/ilab">Learn More →</Link>
              </div>
              <div className="product-item">
                <div className="product-image">
                  <img src="/wp-content/uploads/2022/09/Capture-1__2_-removebg-preview.png" alt="Smartbots" />
                </div>
                <h3>Smartbots</h3>
                <p>AI-powered automation solutions</p>
                <Link to="/products/smartbots">Learn More →</Link>
              </div>
              <div className="product-item">
                <div className="product-image">
                  <img src="/wp-content/uploads/2022/09/Capture-2-removebg-preview-1.png" alt="Vconnect" />
                </div>
                <h3>Vconnect</h3>
                <p>Virtual connectivity platform</p>
                <Link to="/products/vconnect">Learn More →</Link>
              </div>
              <div className="product-item">
                <div className="product-image">
                  <img src="/wp-content/uploads/2022/09/Capture-3-removebg-preview-1.png" alt="SOLAR" />
                </div>
                <h3>SOLAR</h3>
                <p>Smart learning and resource management</p>
                <Link to="/products/solar">Learn More →</Link>
              </div>
              <div className="product-item">
                <div className="product-image">
                  <img src="/wp-content/uploads/2022/09/Capture-4-removebg-preview.png" alt="Iceberg" />
                </div>
                <h3>Iceberg</h3>
                <p>Comprehensive data management</p>
                <Link to="/products/iceberg">Learn More →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="home-section services-overview">
          <div className="section-content">
            <h2 className="Services">Our Services</h2>
            <div className="services-grid-three">
              <div className="service-card">
                <div className="service-icon-large">
                  <img src="/wp-content/uploads/2022/10/image-18-1.png" alt="Rich Content Development" />
                </div>
                <h3>Rich Content Development</h3>
                <p>With a resolution to work as enablers for the reformation of education, we have been instrumental in bringing large amounts of industry-relevant, emerging technology-driven content to higher education.</p>
              </div>
              <div className="service-card">
                <div className="service-icon-large">
                  <img src="/wp-content/uploads/2022/10/image-14.png" alt="Curriculum Workshops" />
                </div>
                <h3>Curriculum Workshops</h3>
                <p>These are conducted to design and develop the courseware relevant to the market trends by the team of industry veterans and Subject matter experts. The content developed will be aligned to industry expectations.</p>
              </div>
              <div className="service-card">
                <div className="service-icon-large">
                  <img src="/wp-content/uploads/2022/10/image-15.png" alt="Train The Trainer" />
                </div>
                <h3>Train The Trainer (T3)</h3>
                <p>We provide an effective training capability through our well-recognized industry-certified trainers. Rich experiential training on various tools offered. Training can be provided in a hybrid model or F2F model.</p>
              </div>
            </div>

            {/* Additional Services */}
            <div className="services-grid-three" style={{marginTop: '3rem'}}>
              <div className="service-card">
                <div className="service-icon-large">
                  <img src="/wp-content/uploads/2022/10/image-16.png" alt="Webinars or Seminars" />
                </div>
                <h3>Webinars or Seminars</h3>
                <p>A virtual/physical/hybrid interactive session conducted by an Industry Domain experts. We conduct webinars/Guest lectures on various emerging technologies across all the industries.</p>
              </div>
              <div className="service-card">
                <div className="service-icon-large">
                  <img src="/wp-content/uploads/2022/10/certificate-icon-achievement-award-diploma-symbol-vector-23403661-1-244x300.jpg" alt="Projects and Internships" />
                </div>
                <h3>Projects and Internships</h3>
                <p>Here we provide an opportunity for students to apply the skills, theories and concepts learned. We offer Industry aligned projects on various emerging technologies and industry experts/SMEs to guide the learners in completing their academic projects.</p>
              </div>
              <div className="service-card">
                <div className="service-icon-large">
                  <img src="/wp-content/uploads/2022/10/image-13.png" alt="Hackathons" />
                </div>
                <h3>Hackathons</h3>
                <p>A hackathon is a time-bound competitive event where participants collaborate to build proofs of concept and minimum viable products for a specific pre-defined problem or to innovate.</p>
              </div>
            </div>
          </div>
        </section>
      </article>
    </div>
  )
}

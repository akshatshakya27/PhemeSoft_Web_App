import React from 'react'

export default function Contact() {
  return (
    <div className="page-contact">
      <article className="page-content">
        <header className="entry-header">
          <h1 className="entry-title">Contact Us</h1>
        </header>
        <div className="entry-content">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>We'd love to hear from you. Reach out to us for inquiries about our products and services.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <h3>Email</h3>
                <p>info@phemesoft.com</p>
              </div>
              
              <div className="contact-item">
                <h3>Location</h3>
                <p>Pheme Software</p>
              </div>
            </div>

            <div className="contact-form">
              <h3>Send us a message</h3>
              <form>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

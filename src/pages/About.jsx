import React, { useEffect, useState } from 'react'

export default function About() {
  const [content, setContent] = useState('')

  useEffect(() => {
    // This will load the static content from the exported HTML
    fetch('/index_static.html')
      .then(r => r.text())
      .then(html => {
        const parser = new DOMParser()
        const doc = parser.parseFromString(html, 'text/html')
        
        // Extract main content and rewrite URLs
        let bodyContent = doc.body ? doc.body.innerHTML : ''
        bodyContent = bodyContent.replace(/https:\/\/www\.phemesoft\.com\/companywebsite/g, '')
        bodyContent = bodyContent.replace(/https:\/\/www\.phemesoft\.com/g, '')
        
        setContent(bodyContent)
      })
      .catch(err => {
        console.error('Error loading content:', err)
        setContent('<div class="content-placeholder"><h1>About Us</h1><p>Content loading...</p></div>')
      })
  }, [])

  return (
    <div className="page-about">
      <article className="page-content">
        <header className="entry-header">
          <h1 className="entry-title">About Us</h1>
        </header>
        <div className="entry-content">
          <div className="about-intro">
                        <div className="about-image">
                          <img src="/wp-content/uploads/2022/08/bg-09-free-img.jpg" alt="About Pheme Software" style={{maxWidth: '100%', borderRadius: '8px', marginBottom: '2rem'}} />
                        </div>
            <h2>Pheme Software</h2>
            <p>
              "Studies have identified a significant 'skills gap' between what students are currently being taught 
              and the skills employers are seeking in today's global economy. Our children must be better prepared 
              than they are now to meet the future challenges of our ever-changing world" - Stephen Covey
            </p>
          </div>
          <div className="about-details">
            <h3>Software That Matters</h3>
            <p>
              At Pheme Software, we are dedicated to bridging the skills gap through innovative technology 
              solutions that empower education and workforce development.
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}

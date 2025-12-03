import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

// Products
import Products from './pages/products/Products'
import Knowbots from './pages/products/Knowbots'
import ILab from './pages/products/ILab'
import Smartbots from './pages/products/Smartbots'
import Vconnect from './pages/products/Vconnect'
import Solar from './pages/products/Solar'
import Iceberg from './pages/products/Iceberg'

// Services
import Services from './pages/services/Services'
import RichContent from './pages/services/RichContent'
import SkillDevelopment from './pages/services/SkillDevelopment'
import CenterOfExcellence from './pages/services/skill-development/CenterOfExcellence'
import CapabilityDevelopment from './pages/services/skill-development/CapabilityDevelopment'
import SkillPark from './pages/services/skill-development/SkillPark'

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Product Routes */}
          <Route path="/products" element={<Products />} />
          <Route path="/products/knowbots" element={<Knowbots />} />
          <Route path="/products/ilab" element={<ILab />} />
          <Route path="/products/smartbots" element={<Smartbots />} />
          <Route path="/products/vconnect" element={<Vconnect />} />
          <Route path="/products/solar" element={<Solar />} />
          <Route path="/products/iceberg" element={<Iceberg />} />
          
          {/* Service Routes */}
          <Route path="/services" element={<Services />} />
          <Route path="/services/rich-content" element={<RichContent />} />
          <Route path="/services/skill-development" element={<SkillDevelopment />} />
          <Route path="/services/skill-development/center-of-excellence" element={<CenterOfExcellence />} />
          <Route path="/services/skill-development/capability-development" element={<CapabilityDevelopment />} />
          <Route path="/services/skill-development/skill-park" element={<SkillPark />} />
        </Routes>
      </Layout>
    </Router>
  )
}

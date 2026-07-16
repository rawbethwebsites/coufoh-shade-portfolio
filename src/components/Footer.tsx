import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>COUFOH SHADE</h3>
            <p>
              Building dreams with precision and integrity. 
              Your trusted partner in residential and commercial construction.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" aria-label="Website">
                <Globe size={24} />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li>Residential Construction</li>
              <li>Commercial Buildings</li>
              <li>Renovations</li>
              <li>Project Management</li>
              <li>Consulting</li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Contact Info</h4>
            <ul>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <Phone size={16} />
                <span>(555) 123-4567</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <Mail size={16} />
                <span>info@coufohshade.com</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <MapPin size={16} style={{ marginTop: '0.25rem' }} />
                <span>123 Construction Ave<br />Building City, ST 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Coufoh Shade Construction. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

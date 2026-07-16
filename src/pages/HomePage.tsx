import { Building2, Hammer, Home, Briefcase, Users, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const services = [
    {
      icon: Home,
      title: 'Residential Construction',
      description: 'Custom homes, additions, and renovations built with precision and care.',
    },
    {
      icon: Building2,
      title: 'Commercial Buildings',
      description: 'Office spaces, retail stores, and industrial facilities designed for business.',
    },
    {
      icon: Hammer,
      title: 'Renovations',
      description: 'Transform your existing space with expert remodeling and upgrades.',
    },
    {
      icon: Briefcase,
      title: 'Project Management',
      description: 'End-to-end oversight ensuring your project stays on time and budget.',
    },
  ]

  const projects = [
    {
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      title: 'Modern Family Home',
      category: 'Residential',
      description: 'Complete custom build in prime location',
    },
    {
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      title: 'Office Complex',
      category: 'Commercial',
      description: '15,000 sq ft corporate headquarters',
    },
    {
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      title: 'Luxury Renovation',
      category: 'Renovation',
      description: 'Full-home modernization and expansion',
    },
  ]

  const testimonials = [
    {
      quote: "Coufoh Shade delivered our dream home on time and within budget. Their attention to detail and professionalism exceeded our expectations.",
      author: 'John & Sarah Mitchell',
      role: 'Homeowners',
    },
    {
      quote: "Working with Coufoh Shade on our office building was seamless. They understood our vision and executed flawlessly.",
      author: 'Michael Chen',
      role: 'CEO, TechStart Inc.',
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Building the Future with Integrity and Innovation</h1>
          <p>
            Coufoh Shade Limited is a premier company specializing in construction, 
            real estate development, facility management, consultancy services, and 
            general contracts. Committed to excellence, integrity, and sustainability.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get a Free Quote
            </Link>
            <Link to="/projects" className="btn btn-secondary btn-lg" style={{ borderColor: '#fff', color: '#fff' }}>
              View Our Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="stats">
        <div className="stat-item">
          <span className="stat-number">5+</span>
          <span className="stat-label">Years Experience</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">100%</span>
          <span className="stat-label">Client Commitment</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">6</span>
          <span className="stat-label">Core Values</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">Nigeria</span>
          <span className="stat-label">& Beyond</span>
        </div>
      </div>

      {/* Services Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Comprehensive construction solutions tailored to your needs</p>
          </div>
          <div className="grid-4">
            {services.map((service, index) => (
              <div key={index} className="card service-card">
                <div className="service-icon">
                  <service.icon size={32} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/services" className="btn btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Projects</h2>
            <p>Explore our portfolio of successful constructions</p>
          </div>
          <div className="grid-3">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/projects" className="btn btn-secondary">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>What Our Clients Say</h2>
            <p>Real feedback from satisfied customers</p>
          </div>
          <div className="grid-2">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial">
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <p className="testimonial-author">{testimonial.author}</p>
                <p className="testimonial-role">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--color-primary)', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: '#fff', marginBottom: '1rem' }}>Ready to Start Your Project?</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Contact us today for a free consultation and quote. Let's build something amazing together.
          </p>
          <Link to="/contact" className="btn btn-primary btn-lg">
            Get Started
          </Link>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="section section-alt">
        <div className="container">
          <div className="trust-badges">
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <Users size={40} />
              </div>
              <span className="trust-badge-label">Licensed & Insured</span>
            </div>
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <Building2 size={40} />
              </div>
              <span className="trust-badge-label">BBB Accredited</span>
            </div>
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <Hammer size={40} />
              </div>
              <span className="trust-badge-label">Quality Guaranteed</span>
            </div>
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <Phone size={40} />
              </div>
              <span className="trust-badge-label">24/7 Support</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

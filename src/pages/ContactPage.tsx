import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would send to a backend or Formspree/EmailJS
    console.log('Form submitted:', formState)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormState({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        budget: '',
        message: '',
      })
    }, 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get a free quote or schedule a consultation</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: '4rem' }}>
            {/* Contact Form */}
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Request a Quote</h2>
              <p style={{ marginBottom: '2rem' }}>
                Fill out the form below and we'll get back to you within 24 hours 
                with a preliminary estimate and consultation availability.
              </p>

              {submitted ? (
                <div className="card" style={{ padding: '2rem', textAlign: 'center', background: 'rgba(34, 197, 94, 0.1)', borderColor: '#22c55e' }}>
                  <CheckCircle size={48} style={{ color: '#22c55e', margin: '0 auto 1rem' }} />
                  <h3 style={{ color: '#22c55e', marginBottom: '0.5rem' }}>Thank You!</h3>
                  <p>We've received your request and will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="projectType">Project Type *</label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formState.projectType}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a service</option>
                        <option value="residential">Residential Construction</option>
                        <option value="commercial">Commercial Construction</option>
                        <option value="renovation">Renovation/Remodeling</option>
                        <option value="project-management">Project Management</option>
                        <option value="general-contracting">General Contracting</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="budget">Estimated Budget</label>
                    <select
                      id="budget"
                      name="budget"
                      value={formState.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select a range</option>
                      <option value="under-50k">Under $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k-250k">$100,000 - $250,000</option>
                      <option value="250k-500k">$250,000 - $500,000</option>
                      <option value="500k-1m">$500,000 - $1,000,000</option>
                      <option value="over-1m">Over $1,000,000</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your project: timeline, specific requirements, location, etc."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                    <Send size={20} />
                    Submit Request
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Get in Touch</h2>
              <p style={{ marginBottom: '2rem' }}>
                Prefer to talk directly? Reach out using the contact information below 
                or visit our office during business hours.
              </p>

              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    background: 'var(--color-primary)', 
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-accent)',
                    flexShrink: 0,
                  }}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Phone</h3>
                    <p style={{ fontSize: '1.125rem' }}>(555) 123-4567</p>
                    <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>Mon-Fri, 8am-6pm</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    background: 'var(--color-primary)', 
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-accent)',
                    flexShrink: 0,
                  }}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Email</h3>
                    <p style={{ fontSize: '1.125rem' }}>info@coufohshade.com</p>
                    <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>Response within 24 hours</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    background: 'var(--color-primary)', 
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-accent)',
                    flexShrink: 0,
                  }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Office</h3>
                    <p style={{ fontSize: '1.125rem' }}>123 Construction Ave</p>
                    <p style={{ fontSize: '1.125rem' }}>Building City, ST 12345</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    background: 'var(--color-primary)', 
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-accent)',
                    flexShrink: 0,
                  }}>
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Business Hours</h3>
                    <p style={{ fontSize: '1rem' }}>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p style={{ fontSize: '1rem' }}>Saturday: 9:00 AM - 2:00 PM</p>
                    <p style={{ fontSize: '1rem' }}>Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Service Area Map Placeholder */}
              <div className="card" style={{ aspectRatio: '16/10', background: 'var(--color-background-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <MapPin size={48} style={{ color: 'var(--color-text-light)', marginBottom: '1rem' }} />
                  <p style={{ color: 'var(--color-text-muted)' }}>Service Area Map</p>
                  <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Greater Metro Area & Surrounding Regions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Service Areas</h2>
            <p>We proudly serve the following regions</p>
          </div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '1rem', 
            flexWrap: 'wrap',
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            {['Beverly Hills', 'San Francisco', 'Oakland', 'San Jose', 'Palo Alto', 'Berkeley', 'Fremont', 'Malibu', 'Stockton', 'Sacramento'].map((area) => (
              <span 
                key={area}
                style={{
                  padding: '0.5rem 1.25rem',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '999px',
                  fontSize: '0.9rem',
                  color: 'var(--color-text)',
                }}
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

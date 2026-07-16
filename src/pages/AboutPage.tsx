import { Users, Award, Shield, Heart, Clock, Target } from 'lucide-react'

export default function AboutPage() {
  const team = [
    { name: 'David Coufoh', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400' },
    { name: 'Sarah Shade', role: 'Project Director', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400' },
    { name: 'Michael Chen', role: 'Lead Architect', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400' },
    { name: 'Jennifer Lopez', role: 'Operations Manager', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400' },
  ]

  const values = [
    { icon: Shield, title: 'Integrity', description: 'Honest communication and transparent pricing on every project.' },
    { icon: Award, title: 'Excellence', description: 'Uncompromising quality in materials and craftsmanship.' },
    { icon: Clock, title: 'Reliability', description: 'On-time completion with minimal disruption to your life.' },
    { icon: Target, title: 'Precision', description: 'Attention to detail in every aspect of construction.' },
    { icon: Heart, title: 'Care', description: 'Treating your property as if it were our own.' },
    { icon: Users, title: 'Partnership', description: 'Collaborative approach to achieve your vision.' },
  ]

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>About Coufoh Shade</h1>
          <p>Building trust and quality since 1999</p>
        </div>
      </div>

      {/* Company Story */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Our Story</h2>
              <p style={{ marginBottom: '1rem' }}>
                Coufoh Shade Construction was founded in 1999 with a simple mission: 
                to deliver exceptional construction services with integrity and craftsmanship. 
                What started as a small residential contracting business has grown into a 
                full-service construction company serving both residential and commercial clients.
              </p>
              <p style={{ marginBottom: '1rem' }}>
                Over the past 25+ years, we've completed over 500 projects, ranging from 
                custom homes and luxury renovations to large-scale commercial developments. 
                Our reputation is built on delivering projects on time, within budget, and 
                exceeding client expectations.
              </p>
              <p>
                Today, Coufoh Shade employs a team of 50+ skilled professionals including 
                architects, project managers, engineers, and craftspeople who share our 
                commitment to quality and client satisfaction.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800" 
                alt="Construction team" 
                style={{ width: '100%', borderRadius: '8px', boxShadow: '0 12px 24px rgba(0,0,0,0.1)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats">
        <div className="stat-item">
          <span className="stat-number">25+</span>
          <span className="stat-label">Years in Business</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">500+</span>
          <span className="stat-label">Projects Completed</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">50+</span>
          <span className="stat-label">Team Members</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">100%</span>
          <span className="stat-label">Satisfaction Rate</span>
        </div>
      </div>

      {/* Values */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="grid-3">
            {values.map((value, index) => (
              <div key={index} className="card service-card">
                <div className="service-icon">
                  <value.icon size={32} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Leadership</h2>
            <p>Experienced professionals dedicated to your success</p>
          </div>
          <div className="grid-4">
            {team.map((member, index) => (
              <div key={index} className="card" style={{ textAlign: 'center' }}>
                <img 
                  src={member.image} 
                  alt={member.name}
                  style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: '8px 8px 0 0' }}
                />
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{member.name}</h3>
                  <p style={{ color: 'var(--color-accent)', fontWeight: '500', fontSize: '0.9rem' }}>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Certifications & Licenses</h2>
            <p>Fully licensed, bonded, and insured for your protection</p>
          </div>
          <div className="trust-badges">
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <Award size={40} />
              </div>
              <span className="trust-badge-label">Licensed Contractor</span>
            </div>
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <Shield size={40} />
              </div>
              <span className="trust-badge-label">Fully Insured</span>
            </div>
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <Users size={40} />
              </div>
              <span className="trust-badge-label">BBB Accredited</span>
            </div>
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <Heart size={40} />
              </div>
              <span className="trust-badge-label">Safety Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Want to Learn More?</h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto 2rem' }}>
            Have questions about our services or want to discuss your project? 
            We'd love to hear from you.
          </p>
          <a href="/contact" className="btn btn-primary btn-lg">
            Contact Us
          </a>
        </div>
      </section>
    </>
  )
}

import { Award, Shield, Heart, Target, Users, Eye } from 'lucide-react'

export default function AboutPage() {
  const values = [
    { icon: Target, title: 'Quality', description: 'We deliver the highest standards in all our projects and services.', color: '#f59e0b' },
    { icon: Shield, title: 'Integrity', description: 'Transparency, accountability, and ethical practices are the foundation of our work.', color: '#1e3a5f' },
    { icon: Eye, title: 'Innovation', description: 'We adopt new solutions to enhance the value of our services.', color: '#0ea5e9' },
    { icon: Users, title: 'Customer Focus', description: 'We listen to our clients, delivering tailored and efficient solutions.', color: '#8b5cf6' },
    { icon: Heart, title: 'Sustainability', description: 'We prioritize environmentally responsible practices in all our operations.', color: '#22c55e' },
    { icon: Award, title: 'Teamwork', description: 'Collaboration within our team and with clients drives our success.', color: '#ec4899' },
  ]

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>About Coufoh Shade Limited</h1>
          <p>A multi-faceted company committed to excellence across Nigeria and beyond</p>
        </div>
      </div>

      {/* Company Story */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Who We Are</h2>
              <p style={{ marginBottom: '1rem' }}>
                Coufoh Shade Limited is a multi-faceted company offering expertise in 
                construction, real estate development, general contracting, facility 
                management, and consultancy services.
              </p>
              <p style={{ marginBottom: '1rem' }}>
                We are known for our commitment to delivering high-quality residential, 
                commercial, and mixed-use projects while maintaining excellence in 
                general contracting and offering advisory services.
              </p>
              <p style={{ marginBottom: '1rem' }}>
                Our focus on innovation, integrity, and sustainability ensures that we 
                meet client needs with tailored solutions. Our experienced team has 
                extensive knowledge of the industry, and we are dedicated to being a 
                trusted name in these fields across Nigeria and beyond.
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

      {/* Vision & Mission */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem' }}>
            <div className="card" style={{ padding: '2.5rem', background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)', color: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '64px', height: '64px', background: 'rgba(255,255,255,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Eye size={32} />
                </div>
                <h2 style={{ color: '#fff', fontSize: '1.75rem' }}>Vision</h2>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.125rem', lineHeight: '1.7' }}>
                To be a leading multi-disciplinary company, recognized for excellence, 
                innovation, and sustainability in construction, real estate, general 
                contracting, and consultancy services both in Nigeria and internationally.
              </p>
            </div>

            <div className="card" style={{ padding: '2.5rem', background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%)', color: '#000' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '64px', height: '64px', background: 'rgba(0,0,0,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Target size={32} />
                </div>
                <h2 style={{ color: '#000', fontSize: '1.75rem' }}>Mission</h2>
              </div>
              <p style={{ color: 'rgba(0,0,0,0.9)', fontSize: '1.125rem', lineHeight: '1.7' }}>
                To provide world-class construction services, real estate development, 
                general contracting, and expert consultancy solutions that enhance the 
                living and working environments of our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="grid-3">
            {values.map((value, index) => (
              <div key={index} className="card service-card">
                <div className="service-icon" style={{ background: value.color, color: '#fff' }}>
                  <value.icon size={32} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Leadership</h2>
            <p>Experienced leadership driving innovation and excellence</p>
          </div>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="card" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem', alignItems: 'center', padding: '2rem' }}>
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400" 
                alt="Usifoh Courage"
                style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: '8px' }}
              />
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Usifoh Courage</h3>
                <p style={{ color: 'var(--color-accent)', fontWeight: '600', marginBottom: '1.5rem' }}>Managing Director/CEO</p>
                <p style={{ marginBottom: '1rem' }}>
                  With over 5 years of experience in construction, real estate development, 
                  general contracting, facility management, and consultancy, Usifoh Courage 
                  has developed significant expertise across multiple sectors.
                </p>
                <p>
                  His vision for establishing Coufoh Shade Limited was to create a company 
                  that stands for innovation, sustainability, and excellence in everything 
                  from real estate to contracting and advisory services.
                </p>
              </div>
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

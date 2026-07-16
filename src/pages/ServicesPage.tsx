import { Building2, Home, Briefcase, Users, PenTool, Wrench } from 'lucide-react'

export default function ServicesPage() {
  const services = [
    {
      icon: Home,
      title: 'Real Estate Development',
      description: 'We design and build high-quality residential, commercial, and mixed-use properties, ensuring modern standards for aesthetics, functionality, and sustainability.',
      features: ['Residential Properties', 'Commercial Buildings', 'Mixed-Use Developments', 'Modern Design Standards'],
    },
    {
      icon: Building2,
      title: 'Construction Services',
      description: 'Comprehensive construction services from planning and design to execution, ensuring on-time and on-budget delivery of projects.',
      features: ['Project Planning', 'Design & Execution', 'On-Time Delivery', 'Budget Management'],
    },
    {
      icon: Briefcase,
      title: 'General Contracting',
      description: 'Full-service general contracting with coordination of all trades, permit acquisition, and quality assurance throughout the project lifecycle.',
      features: ['Subcontractor Coordination', 'Permit Acquisition', 'Site Management', 'Quality Control'],
    },
    {
      icon: Users,
      title: 'Facility Management',
      description: 'Professional facility management services to maintain and optimize your properties for long-term value and operational efficiency.',
      features: ['Property Maintenance', 'Operations Management', 'Preventive Care', 'Asset Optimization'],
    },
    {
      icon: PenTool,
      title: 'Consultancy Services',
      description: 'Expert advisory services for construction and real estate projects, providing strategic guidance and technical expertise.',
      features: ['Project Advisory', 'Technical Consulting', 'Feasibility Studies', 'Strategic Planning'],
    },
    {
      icon: Wrench,
      title: 'General Contracts',
      description: 'Versatile general contract services for diverse client needs, delivering value-driven solutions across multiple sectors.',
      features: ['Multi-Sector Expertise', 'Custom Solutions', 'Value-Driven Service', 'Industry Standards'],
    },
  ]

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive construction solutions for every need</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-4">
            {services.map((service, index) => (
              <div key={index} className="card service-card">
                <div className="service-icon">
                  <service.icon size={32} />
                </div>
                <h3>{service.title}</h3>
                <p style={{ marginBottom: '1.5rem' }}>{service.description}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, textAlign: 'left' }}>
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                      ✓ {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section section-alt" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Need a Custom Solution?</h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto 2rem' }}>
            Every project is unique. Contact us to discuss your specific requirements 
            and get a tailored solution.
          </p>
          <a href="/contact" className="btn btn-primary btn-lg">
            Request a Consultation
          </a>
        </div>
      </section>
    </>
  )
}

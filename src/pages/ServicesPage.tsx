import { Building2, Hammer, Home, Briefcase, Truck, Paintbrush, Wrench, TreePine } from 'lucide-react'

export default function ServicesPage() {
  const services = [
    {
      icon: Home,
      title: 'Residential Construction',
      description: 'From custom dream homes to multi-family developments, we build residences that stand the test of time. Our team handles every phase from foundation to finish.',
      features: ['Custom Home Building', 'Multi-Family Units', 'Townhomes & Condos', 'Luxury Estates'],
    },
    {
      icon: Building2,
      title: 'Commercial Construction',
      description: 'Office buildings, retail spaces, warehouses, and industrial facilities. We deliver commercial projects that meet your business needs and budget.',
      features: ['Office Buildings', 'Retail Stores', 'Warehouses', 'Industrial Facilities'],
    },
    {
      icon: Hammer,
      title: 'Renovations & Remodeling',
      description: 'Transform your existing space with expert renovations. We breathe new life into outdated structures with modern design and functionality.',
      features: ['Full Home Renovations', 'Kitchen Remodels', 'Bathroom Upgrades', 'Basement Finishing'],
    },
    {
      icon: Briefcase,
      title: 'Project Management',
      description: 'Comprehensive oversight from planning to completion. We coordinate all trades, manage timelines, and ensure quality control throughout.',
      features: ['Pre-Construction Planning', 'Schedule Management', 'Budget Control', 'Quality Assurance'],
    },
    {
      icon: Truck,
      title: 'General Contracting',
      description: 'As your general contractor, we manage all aspects of your construction project, coordinating subcontractors and ensuring seamless execution.',
      features: ['Subcontractor Coordination', 'Permit Acquisition', 'Site Management', 'Final Inspections'],
    },
    {
      icon: Paintbrush,
      title: 'Interior Finishing',
      description: 'Professional interior work including drywall, painting, flooring, and trim. We create beautiful, functional interior spaces.',
      features: ['Drywall Installation', 'Interior Painting', 'Flooring Installation', 'Custom Millwork'],
    },
    {
      icon: Wrench,
      title: 'Maintenance & Repairs',
      description: 'Ongoing maintenance and repair services to keep your property in top condition. Quick response for urgent repairs.',
      features: ['Structural Repairs', 'Water Damage Restoration', 'Routine Maintenance', 'Emergency Services'],
    },
    {
      icon: TreePine,
      title: 'Site Development',
      description: 'Land clearing, grading, and site preparation. We prepare your land for construction with proper drainage and foundation readiness.',
      features: ['Land Clearing', 'Grading & Excavation', 'Drainage Solutions', 'Utility Installation'],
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

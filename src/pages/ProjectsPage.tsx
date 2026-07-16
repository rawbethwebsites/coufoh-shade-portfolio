import { useState } from 'react'
import { Filter } from 'lucide-react'

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Residential', 'Commercial', 'Renovation', 'Industrial']

  const projects = [
    {
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      title: 'Modern Family Home',
      category: 'Residential',
      description: 'Complete custom build featuring open floor plan, gourmet kitchen, and luxury finishes throughout.',
      location: 'Beverly Hills, CA',
      year: '2024',
    },
    {
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      title: 'Tech Hub Office Complex',
      category: 'Commercial',
      description: '15,000 sq ft corporate headquarters with modern amenities and sustainable design.',
      location: 'San Francisco, CA',
      year: '2024',
    },
    {
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      title: 'Victorian Home Restoration',
      category: 'Renovation',
      description: 'Complete restoration of historic Victorian home with modern updates while preserving original character.',
      location: 'Oakland, CA',
      year: '2023',
    },
    {
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800',
      title: 'Manufacturing Facility',
      category: 'Industrial',
      description: '50,000 sq ft manufacturing plant with specialized ventilation and heavy-duty infrastructure.',
      location: 'Fremont, CA',
      year: '2023',
    },
    {
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      title: 'Luxury Estate',
      category: 'Residential',
      description: '12,000 sq ft custom estate with pool, guest house, and panoramic views.',
      location: 'Malibu, CA',
      year: '2024',
    },
    {
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      title: 'Corporate Office Renovation',
      category: 'Commercial',
      description: 'Complete office makeover with collaborative spaces and modern technology integration.',
      location: 'Palo Alto, CA',
      year: '2023',
    },
    {
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800',
      title: 'Kitchen Remodel',
      category: 'Renovation',
      description: 'Gourmet kitchen transformation with custom cabinetry, quartz countertops, and premium appliances.',
      location: 'San Jose, CA',
      year: '2024',
    },
    {
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800',
      title: 'Distribution Center',
      category: 'Industrial',
      description: '100,000 sq ft distribution center with automated systems and loading dock facilities.',
      location: 'Stockton, CA',
      year: '2023',
    },
    {
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      title: 'Contemporary Townhomes',
      category: 'Residential',
      description: 'Development of 12 contemporary townhomes with rooftop decks and smart home features.',
      location: 'Berkeley, CA',
      year: '2024',
    },
  ]

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Our Projects</h1>
          <p>Explore our portfolio of successful constructions</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filter Buttons */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '0.75rem', 
            marginBottom: '3rem',
            flexWrap: 'wrap'
          }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`btn ${filter === cat ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid-3">
            {filteredProjects.map((project, index) => (
              <div key={index} className="project-card">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', opacity: 0.8 }}>
                    <span>{project.location}</span> • <span>{project.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)' }}>
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Ready to Start Your Project?</h2>
          <p style={{ maxWidth: '600px', margin: '1rem auto 2rem' }}>
            Let's discuss your vision and bring it to life with the same quality 
            and attention to detail you see in our portfolio.
          </p>
          <a href="/contact" className="btn btn-primary btn-lg">
            Get a Free Quote
          </a>
        </div>
      </section>
    </>
  )
}

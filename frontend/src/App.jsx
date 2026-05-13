import { useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'https://trial-broker-app.onrender.com/api'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [properties, setProperties] = useState([])
  const [services, setServices] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [stats, setStats] = useState({ properties: 0, tenants: 0, years: 0, satisfaction: 0 })
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', budget: '', message: '' })
  const [formStatus, setFormStatus] = useState(null)

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [propRes, servRes, testRes, statRes] = await Promise.all([
        fetch(`${API_URL}/properties`),
        fetch(`${API_URL}/services`),
        fetch(`${API_URL}/testimonials`),
        fetch(`${API_URL}/stats`)
      ])
      if (propRes.ok) setProperties(await propRes.json())
      if (servRes.ok) setServices(await servRes.json())
      if (testRes.ok) setTestimonials(await testRes.json())
      if (statRes.ok) setStats(await statRes.json())
    } catch (err) {
      console.error('Failed to fetch data:', err)
      setFallbackData()
    }
  }

  const setFallbackData = () => {
    setProperties([
      { id: 1, title: "Luxury 2BHK in Koregaon Park", price: 25000, location: "Koregaon Park, Pune", beds: 2, baths: 2, sqft: 1200, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600", tag: "Featured" },
      { id: 2, title: "Cozy Studio in Khadki", price: 18000, location: "Khadki, Pune", beds: 1, baths: 1, sqft: 550, image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600", tag: "Available Now" },
      { id: 3, title: "Spacious 3BHK in Baner", price: 35000, location: "Baner, Pune", beds: 3, baths: 2, sqft: 1800, image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600", tag: "New Listing" }
    ])
    setServices([
      { id: 1, icon: "search", title: "Property Search", description: "Find your perfect flat from our curated collection" },
      { id: 2, icon: "handshake", title: "Brokerage Services", description: "Professional guidance throughout the rental process" },
      { id: 3, icon: "file-contract", title: "Documentation", description: "Complete paperwork assistance" },
      { id: 4, icon: "home", title: "Move-in Assistance", description: "End-to-end support for your new home" }
    ])
    setTestimonials([
      { id: 1, text: "NestFinders made my flat search incredibly easy!", name: "Rahul Kumar", role: "Software Engineer", initials: "RK" },
      { id: 2, text: "Found a great place near my college. Highly recommended!", name: "Anjali Patil", role: "MBA Student", initials: "AP" },
      { id: 3, text: "Professional, transparent, and reliable service.", name: "Suresh Mehta", role: "Business Owner", initials: "SM" }
    ])
    setStats({ properties: 500, tenants: 1200, years: 15, satisfaction: 98 })
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (res.ok) {
        setFormStatus('success')
        setFormData({ name: '', email: '', phone: '', budget: '', message: '' })
        setTimeout(() => setFormStatus(null), 3000)
      }
    } catch (err) {
      setFormStatus('error')
    }
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="app">
      <div className="bg-grid"></div>
      <div className="gradient-orb orb-1"></div>
      <div className="gradient-orb orb-2"></div>
      <div className="gradient-orb orb-3"></div>

      <nav className={navScrolled ? 'scrolled' : ''}>
        <div className="container">
          <a href="#" className="logo" onClick={() => scrollTo('home')}>
            <div className="logo-icon"><i className="fas fa-home"></i></div>
            NestFinders
          </a>
          <ul className="nav-links">
            <li><a onClick={() => scrollTo('home')}>Home</a></li>
            <li><a onClick={() => scrollTo('services')}>Services</a></li>
            <li><a onClick={() => scrollTo('properties')}>Properties</a></li>
            <li><a onClick={() => scrollTo('contact')}>Contact</a></li>
          </ul>
          <a onClick={() => scrollTo('contact')} className="nav-cta">Get Started</a>
          <button className="menu-toggle" onClick={() => setMobileMenuOpen(true)}>
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <button className="menu-close" onClick={() => setMobileMenuOpen(false)}>
          <i className="fas fa-times"></i>
        </button>
        <ul>
          <li><a onClick={() => scrollTo('home')}>Home</a></li>
          <li><a onClick={() => scrollTo('services')}>Services</a></li>
          <li><a onClick={() => scrollTo('properties')}>Properties</a></li>
          <li><a onClick={() => scrollTo('contact')}>Contact</a></li>
        </ul>
      </div>
      <div className={`overlay ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>

      <section className="hero" id="home">
        <div className="hero-content">
          <FadeIn>
            <div className="hero-badge">
              <i className="fas fa-bolt"></i>
              <span>{properties.length}+ Properties Available</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1>Find Your Perfect <span className="hero-gradient-text">Flat in Pune</span></h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p>Discover premium rental flats across Pune's most sought-after locations. Your dream home is just a click away.</p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="hero-buttons">
              <a onClick={() => scrollTo('properties')} className="btn-primary">Explore Properties</a>
              <a onClick={() => scrollTo('contact')} className="btn-secondary">Talk to Us</a>
            </div>
          </FadeIn>
        </div>
        <div className="scroll-indicator">
          <span>Scroll</span>
          <i className="fas fa-chevron-down"></i>
        </div>
      </section>

      <section className="services" id="services">
        <div className="container">
          <div className="section-header">
            <FadeIn><h2>Our <span className="gradient-text">Services</span></h2></FadeIn>
            <FadeIn><p>End-to-end rental solutions tailored to your unique needs</p></FadeIn>
            <FadeIn><div className="accent-line"></div></FadeIn>
          </div>
          <div className="services-grid">
            {services.map((service, i) => (
              <FadeIn key={service.id} delay={i * 0.1} className="service-card">
                <div className="service-icon"><i className={`fas fa-${service.icon}`}></i></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="properties" id="properties">
        <div className="container">
          <div className="section-header">
            <FadeIn><h2>Featured <span className="gradient-text">Properties</span></h2></FadeIn>
            <FadeIn><p>Handpicked selection of premium flats ready for move-in</p></FadeIn>
            <FadeIn><div className="accent-line"></div></FadeIn>
          </div>
          <div className="properties-grid">
            {properties.map((prop, i) => (
              <FadeIn key={prop.id} delay={i * 0.1} className="property-card">
                <div className="property-image">
                  <img src={prop.image} alt={prop.title} />
                  <span className="property-tag">{prop.tag}</span>
                </div>
                <div className="property-details">
                  <div className="property-price">₹{prop.price.toLocaleString()} <span>/month</span></div>
                  <h3>{prop.title}</h3>
                  <div className="property-location">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{prop.location}</span>
                  </div>
                  <div className="property-features">
                    <span><i className="fas fa-bed"></i> {prop.beds} Beds</span>
                    <span><i className="fas fa-bath"></i> {prop.baths} Baths</span>
                    <span><i className="fas fa-ruler-combined"></i> {prop.sqft} sqft</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="why-us">
        <div className="container">
          <div className="section-header">
            <FadeIn><h2>Why <span className="gradient-text">Choose Us</span></h2></FadeIn>
            <FadeIn><p>Experience the difference of working with Pune's most trusted rental agency</p></FadeIn>
            <FadeIn><div className="accent-line"></div></FadeIn>
          </div>
          <div className="why-us-grid">
            {[
              { num: '1', title: 'Verified Properties', desc: 'Every listing is personally verified to ensure you get exactly what you see' },
              { num: '2', title: 'Transparent Pricing', desc: 'No hidden fees or surprise charges. What you see is what you pay' },
              { num: '3', title: 'Expert Local Knowledge', desc: 'Our team knows Pune inside out - from traffic patterns to neighborhood gems' },
              { num: '4', title: '24/7 Support', desc: 'Round-the-clock assistance for all your rental needs and emergencies' },
              { num: '5', title: 'Flexible Lease Terms', desc: 'Customizable rental agreements that adapt to your lifestyle' },
              { num: '6', title: 'Zero Brokerage Options', desc: 'Select from fee-free properties and save on brokerage costs' }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1} className="why-us-item">
                <div className="why-us-number">{item.num}</div>
                <div className="why-us-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {[
              { value: stats.properties, label: 'Properties Managed' },
              { value: stats.tenants, label: 'Happy Tenants' },
              { value: stats.years, label: 'Years Experience' },
              { value: stats.satisfaction, label: '% Satisfaction Rate', suffix: '%' }
            ].map((stat, i) => (
              <FadeIn key={i} delay={i * 0.1} className="stat-item">
                <div className="stat-number">{stat.value}{stat.suffix || '+'}</div>
                <div className="stat-label">{stat.label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <FadeIn><h2>What Our <span className="gradient-text">Clients Say</span></h2></FadeIn>
            <FadeIn><p>Don't just take our word for it - hear from our satisfied tenants</p></FadeIn>
            <FadeIn><div className="accent-line"></div></FadeIn>
          </div>
          <div className="testimonials-wrapper">
            {testimonials.map((test, i) => (
              <FadeIn key={test.id} delay={i * 0.1} className="testimonial-card">
                <p className="testimonial-text">"{test.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{test.initials}</div>
                  <div className="author-info">
                    <h4>{test.name}</h4>
                    <span>{test.role}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info">
              <FadeIn><h2>Let's Find Your <span className="gradient-text">Dream Home</span></h2></FadeIn>
              <FadeIn><p>Ready to find your perfect flat? Contact us today and let's make it happen!</p></FadeIn>
              <div className="contact-details">
                {[
                  { icon: 'map-marker-alt', text: 'MG Road, Pune - 411001' },
                  { icon: 'phone', text: '+91 98765 43210' },
                  { icon: 'envelope', text: 'hello@nestfinders.com' },
                  { icon: 'clock', text: 'Mon - Sat: 9:00 AM - 7:00 PM' }
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.1} className="contact-item">
                    <div className="contact-icon"><i className={`fas fa-${item.icon}`}></i></div>
                    <span>{item.text}</span>
                  </FadeIn>
                ))}
              </div>
            </div>
            <FadeIn className="contact-form">
              <form onSubmit={handleFormSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" placeholder="Enter your name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="Enter your email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="Enter your phone number" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Budget Range</label>
                    <input type="text" placeholder="e.g. 20k - 30k" value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} />
                  </div>
                  <div className="form-group full-width">
                    <label>Message</label>
                    <textarea placeholder="Tell us about your requirements..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
                  </div>
                </div>
                <button type="submit" className="btn-primary">
                  {formStatus === 'success' ? 'Message Sent!' : 'Send Message'}
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <a href="#" className="logo">
                <div className="logo-icon"><i className="fas fa-home"></i></div>
                NestFinders
              </a>
              <p>Your trusted partner for finding the perfect rental flat in Pune. We make home hunting simple, transparent, and enjoyable.</p>
              <div className="social-links">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><a onClick={() => scrollTo('home')}>Home</a></li>
                <li><a onClick={() => scrollTo('services')}>Services</a></li>
                <li><a onClick={() => scrollTo('properties')}>Properties</a></li>
                <li><a onClick={() => scrollTo('contact')}>Contact</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Popular Areas</h4>
              <ul>
                <li><a href="#">Koregaon Park</a></li>
                <li><a href="#">Baner</a></li>
                <li><a href="#">Aundh</a></li>
                <li><a href="#">Khadki</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Property Types</h4>
              <ul>
                <li><a href="#">1 BHK Flats</a></li>
                <li><a href="#">2 BHK Flats</a></li>
                <li><a href="#">3 BHK Flats</a></li>
                <li><a href="#">PG/Hostels</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2024 NestFinders. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
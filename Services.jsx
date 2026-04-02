import { useEffect } from "react";
import "./Services.css";
import Logo from "./assets/logo.png";


const services = [
  {
    id: "01",
    title: "Digital Marketing",
    description: "Strategic campaigns that drive engagement and convert traffic into loyal brand advocates.",
    active: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="34" height="34">
        <polyline points="3 17 7 11 11 14 15 8 21 4"/>
        <polyline points="16 4 21 4 21 9"/>
      </svg>
    ),
  },
  {
    id: "02",
    title: "Branding",
    description: "Defining your visual story through intentional typography, color theory, and soul-led design.",
    active: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="34" height="34">
        <path d="M12 21C12 21 4 15 4 9a8 8 0 0 1 16 0c0 6-8 12-8 12z"/>
        <path d="M12 9v4"/>
        <circle cx="12" cy="9" r="1" fill="#4ade80"/>
      </svg>
    ),
  },
  {
    id: "03",
    title: "Web Designing & Development",
    description: "High-performance digital flagship stores and editorial websites that prioritize user experience.",
    active: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="34" height="34">
        <rect x="2" y="4" width="20" height="13" rx="3"/>
        <path d="M8 21h8"/>
        <path d="M12 17v4"/>
        <path d="M8 11l2.5 2.5L8 16"/>
        <path d="M13 14h3"/>
      </svg>
    ),
  },
  {
    id: "04",
    title: "EL Printing",
    description: "Premium physical touchpoints that translate digital excellence into tangible high-end assets.",
    active: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="34" height="34">
        <path d="M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/>
        <rect x="7" y="13" width="10" height="8" rx="1"/>
        <path d="M7 9V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5"/>
        <line x1="10" y1="17" x2="14" y2="17"/>
      </svg>
    ),
  },
  {
    id: "05",
    title: "Advertising",
    description: "Targeted reach through data-driven placements on high-authority digital platforms.",
    active: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="34" height="34">
        <path d="M19 6c1 1 1 5-4 7"/>
        <path d="M5 8h9c0 0 4 .5 4 4s-4 4-4 4H5l-2-4 2-4z"/>
        <path d="M7 16l1.5 4"/>
      </svg>
    ),
  },
  {
    id: "06",
    title: "Graphic Design",
    description: "Bespoke visual content that captures attention in an increasingly noisy digital world.",
    active: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="34" height="34">
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
        <path d="M15 5l4 4"/>
      </svg>
    ),
  },
];

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <path d="M7 17L17 7M7 7h10v10"/>
  </svg>
);

function ServiceCard({ id, title, description, icon, active }) {
  return (
    
    <div className={`service-card${active ? " active" : ""}`}>
      <div className="card-top">
        <div className="card-icon">{icon}</div>
        <span className="card-number">{id}</span>
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>
      <a href="#" className="card-btn">
        <ArrowIcon />
      </a>
    </div>
  );
}

export default function Services() {
  // FIX: trigger card animations only when scrolled into view
  useEffect(() => {
    const cards = document.querySelectorAll(".service-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    
    <section  id="services" className="services-section">
      <div className="services-header">
        <h2 className="services-title">Services we offer to scale your vision</h2>
        <p className="services-subtitle">
          Specialized solutions tailored to the modern digital landscape, combining aesthetic mastery with technical precision.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <ServiceCard key={service.id} {...service} />
        ))}

      </div>
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="nav-logo">
            <div className="logo-placeholder">
              <img
                src={Logo}
                alt="Push Digital Logo"
                className="hero-logo"
              />
              <span className="logo-tagline">We Brand IT!</span>
            </div>
          </div>

          <ul className="nav-links">

  <li>
    <a href="#home" onClick={(e) => {
      e.preventDefault();
      document.getElementById("home").scrollIntoView({ behavior: "smooth" });
    }}>Home</a>
  </li>

  <li>
    <a href="#strategy" onClick={(e) => {
      e.preventDefault();
      document.getElementById("strategy").scrollIntoView({ behavior: "smooth" });
    }}>Strategy</a>
  </li>

  <li>
    <a href="#services" onClick={(e) => {
      e.preventDefault();
      document.getElementById("services").scrollIntoView({ behavior: "smooth" });
    }}>Services</a>
  </li>

  <li>
    <a href="#testimonial" onClick={(e) => {
      e.preventDefault();
      document.getElementById("testimonial").scrollIntoView({ behavior: "smooth" });
    }}>Testimonial</a>
  </li>

  <li>
    <a href="#contact" onClick={(e) => {
      e.preventDefault();
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    }}>Contact</a>
    
  </li>

</ul>

          <button className="nav-cta">Get Started</button>
        </div>
      </nav>
    </section>
  );
}
import { useState } from "react";
import "./Last.css";

const ShareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
  </svg>
);

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const LinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
);

export default function PushDigitalFooter() {
  const [hovered, setHovered] = useState(null);

  return (
    <footer className="footer-root">
      <div className="footer-main">

        {/* Left: Brand */}
        <div className="footer-brand">
          <div className="brand-title">Push Digital</div>
          <p className="brand-desc">
            We architecturalize digital growth through curated design and tactical strategy.
            Premium solutions for brands that demand authority.
          </p>
          <div className="icon-buttons">
            {[
              { id: "share", Icon: ShareIcon, label: "Share" },
              { id: "globe", Icon: GlobeIcon, label: "Website" },
              { id: "link",  Icon: LinkIcon,  label: "Link" },
            ].map(({ id, Icon, label }) => (
              <button
                key={id}
                className="icon-btn"
                aria-label={label}
                onMouseEnter={() => setHovered(id)}
                onMouseLeave={() => setHovered(null)}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>

        {/* Middle: Explore */}
        <nav className="nav-col">
          <div className="nav-heading">Explore</div>
          <ul className="nav-li">
            {["Strategy", "Services", "Portfolio", "Contact"].map((item) => (
              <li key={item}><a href="#">{item}</a></li>
            ))}
          </ul>
        </nav>

        {/* Right: Legal */}
        <nav className="nav-c">
          <div className="nav-heading">Legal</div>
          <ul className="nav-li">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <li key={item}><a href="#">{item}</a></li>
            ))}
          </ul>
        </nav>

      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <span className="footer-copy">© 2024 Push Digital. All rights reserved.</span>
       
      </div>
       {/* <ul className="nav-links"> */}
{/* 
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

   
  </li> */}

{/* </ul> */}
    </footer>
  );
}
import { useState } from "react";
import "./Contact.css";
import Logo from "./assets/logo.png";



const ContactIcon = ({ type }) => {
  if (type === "email")
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1f3a" strokeWidth="1.8">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <polyline points="2,4 12,13 22,4" />
      </svg>
    );
  if (type === "phone")
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1f3a" strokeWidth="1.8">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12" y2="18" strokeLinecap="round" strokeWidth="2.5" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1a1f3a" strokeWidth="1.8">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
};

const contactItems = [
  { type: "email", label: "EMAIL US", value: "enquiry@push.digital" },
  { type: "phone", label: "CALL US", value: "44 - 42633329 / 98402 64453" },
  {
    type: "location",
    label: "VISIT US",
    value: "#339/97, Lakshmanaswamy Salai, KK Nagar, Chennai - 600 078, Tamil Nadu, INDIA.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Form submitted:", form);
  };

  return (
    <div className="contact-page">
      {/* LEFT SIDE */}
      <div className="contact-left">
        <h1 className="headline">
          Let's build something{" "}
          <span className="legendary">legendary</span> together.
        </h1>
        <p className="subtext">
          Ready to elevate your digital presence? Reach out and let's start a
          conversation about your future.
        </p>

        <div className="contact-list">
          {contactItems.map((item) => (
            <div key={item.type} className="contact-item">
              <div className="icon-box">
                <ContactIcon type={item.type} />
              </div>
              <div>
                <div className="contact-label">{item.label}</div>
                <div className="contact-value">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="contact-right">
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="John"
            />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Doe"
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label>Email Address</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />
        </div>

        <div className="form-group full-width">
          <label>Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your project..."
          />
        </div>

        <button className="send-btn" onClick={handleSubmit}>
          Send Message
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#39e07b" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="13,6 19,12 13,18" />
          </svg>
        </button>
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
    </div>
  );
}
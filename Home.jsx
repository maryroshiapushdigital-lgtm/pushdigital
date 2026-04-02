import React from "react";
import "./Home.css";
import Logo from "./assets/logo.png";
import Studio from "./assets/studio.jpg";


const Home = () => {
  return (
    
    
    <div id="home" className="hero-wrapper">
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

      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="hero-badge">THE DIGITAL ARCHITECTS</div>

            <h1 className="hero-heading">
              We Create Digital
              <br />
              Experiences that
              <br />
              people
              <br />
              <span className="hero-highlight">Remember</span>
            </h1>

            <p className="hero-para">
              Transforming bold ideas into high-impact digital realities. We
              build high-end editorial experiences that feel curated,
              intentional, and authoritative.
            </p>

            <div className="hero-buttons">
              <button className="btn-primary">Start a Project →</button>
              <button className="btn-secondary">More About Us</button>
            </div>
          </div>

          <div className="hero-right">
            <div className="image-card">
              <div className="image-placeholder">
                <img
                  src={Studio}
                  alt="Digital workspace"
                  className="hero-img"
                />
              </div>

              <div className="floating-card">
                <div className="floating-number">10+</div>
                <div className="floating-text">
                  Years of Crafting<br />Digital Excellence
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
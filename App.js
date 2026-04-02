import Home from "./Home";
import Strategy from "./Strategy";
import Services from "./Services";
import Testimonial from "./Testimonial";
import Contact from "./Contact";
import Last from "./Last";

function App() {
  return (
    <>
      {/* ✅ SINGLE NAVBAR */}
      <nav className="navbar">
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#strategy">Strategy</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#testimonial">Testimonial</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* ✅ SECTIONS */}
      <div className="footer-links">
        <div id="home"><Home /></div>
        <div id="strategy"><Strategy /></div>
        <div id="services"><Services /></div>
        <div id="testimonial"><Testimonial /></div>
        <div id="contact"><Contact /></div>
      </div>

      {/* ✅ FIX 4: Render the missing Last/Footer component */}
      <Last />
    </>
  );
}

export default App;
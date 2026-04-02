import { useState, useEffect } from "react";
import "./Testimonial.css";
import img1 from "./assets/Zebronics.png";
// import img2 from "./assets/Dec.png";
import img3 from "./assets/Hyundai.png";
import Logo from "./assets/logo.png";
import img4 from "./assets/Dec.png";
import img5 from "./assets/Jun.png";
import img6 from "./assets/Sri.png";
import img7 from "./assets/edi.png";

/* ─────────────────────────────────────
   TESTIMONIAL DATA
   Replace each `image` with your actual path.
───────────────────────────────────── */
const testimonials = [
  {
    name: "Client One",
    role: "COO, First Company",
    text: '"Their team transformed our entire brand presence. The results exceeded every expectation we had coming into the project."',
    image: img1,
  },
  
  {
    name: "Marcus Thorne",
    role: "CEO, Thorne Dynamics",
    text: '"Push Digital didn\'t just redesign our website; they architected a completely new digital identity. Our online presence went from a generic gallery to a high-converting editorial powerhouse within months."',
    image: img3,
  },
  {
    name: "Client Four",
    role: "Director, Fourth Agency",
    text: '"The attention to detail and strategic thinking they brought to our project set a new benchmark for what we expect from digital partners."',
    image: img4,
  },
  {
    name: "Client Five",
    role: "VP, Fifth Ventures",
    text: '"From concept to launch, the process was seamless. Our engagement metrics doubled within the first quarter after going live."',
    image: img5,
  },
  {
    name: "Client Five",
    role: "VP, Fifth Ventures",
    text: '"From concept to launch, the process was seamless. Our engagement metrics doubled within the first quarter after going live."',
    image: img6,
  },
 {
    name: "Client Five",
    role: "VP, Fifth Ventures",
    text: '"From concept to launch, the process was seamless. Our engagement metrics doubled within the first quarter after going live."',
    image: img7,
  },
];

const TOTAL = testimonials.length;

/* ─────────────────────────────────────
   AVATAR COMPONENT
   Pure flex item — position: relative,
   no translateX, no absolute positioning.
   Scale + opacity driven by distance
   from centerIndex.
───────────────────────────────────── */
function Avatar({ index, centerIndex, onClick, onImageClick }) {
  const dist     = Math.abs(index - centerIndex);
  const isActive = dist === 0;
  const t        = testimonials[index];

  /* Scale: center=1.2, adjacent=0.9, outer=0.72 */
  const scale   = isActive ? 1.2 : dist === 1 ? 0.9 : 0.72;
  const opacity = isActive ? 1   : dist === 1 ? 0.65 : 0.4;

  return (
    <div
      className={`ts-avatar${isActive ? " active" : ""}`}
      onClick={() => onClick(index)}
      style={{
        transform: `scale(${scale})`,
        opacity,
        zIndex: isActive ? 2 : 1,
      }}
      aria-label={t.name}
    >
      {t.image ? (
        /* Replace src with your image path */
        <img
          src={t.image}
          alt={t.name}
          style={{ cursor: "zoom-in" }}
          onClick={(e) => {
            e.stopPropagation();           /* prevent carousel navigation */
            onImageClick(t.image, t.name); /* activate blurred background */
          }}
        />
      ) : (
        /* Placeholder shown when no image is set */
        <div className="ts-placeholder">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill={isActive ? "#4ade80" : "#7a92a8"} />
            <path
              d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
              stroke={isActive ? "#4ade80" : "#7a92a8"}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────── */
export default function TestimonialCarousel() {
  const [centerIndex,     setCenterIndex]     = useState(2);
  const [fade,            setFade]            = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState({ src: Logo, alt: "logo" });
  const [isBgActive,      setIsBgActive]      = useState(true);

  /* Sync blurred background when centerIndex changes (arrow clicks) */
  useEffect(() => {
    if (!isBgActive) return;
    const current = testimonials[centerIndex];
    if (current.image) {
      setFullscreenImage({ src: current.image, alt: current.name });
    }
  }, [centerIndex, isBgActive]);

  /* Close background on Escape — only for client image backgrounds */
  useEffect(() => {
    if (!fullscreenImage || fullscreenImage.alt === "logo") return;
    const onKey = (e) => { if (e.key === "Escape") closeFullscreen(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreenImage]);

  /* Navigate carousel */
  const goTo = (index) => {
    const next = ((index % TOTAL) + TOTAL) % TOTAL;
    if (next === centerIndex) return;
    setFade(true);
    setTimeout(() => {
      setCenterIndex(next);
      setFade(false);
    }, 280);
  };

  /* Open blurred background from image click */
  const openFullscreen = (src, alt) => {
    setIsBgActive(true);
    setFullscreenImage({ src, alt });
  };

  /* Close background — reverts to logo */
  const closeFullscreen = () => {
    setFullscreenImage({ src: Logo, alt: "logo" });
  };

  /*
    Visible window: always 5 items centered on centerIndex.
    Wraps around using modulo so carousel is infinite.
    [ -2, -1, 0, +1, +2 ] offsets from center.
  */
  const visibleIndices = [-2, -1, 0, 1, 2].map(
    (offset) => ((centerIndex + offset) % TOTAL + TOTAL) % TOTAL
  );

  const current = testimonials[centerIndex];

  return (
    <div  id="testimonial" className="ts-page">

      {/* ── LAYER 1: Blurred background ──
          Logo on load, client image after click.
          filter: blur lives ONLY here — never on a parent. */}
      {fullscreenImage && (
        <div className="ts-bg-image">
  <img src={fullscreenImage.src} alt="" />
</div>
      )}

      {/* Close button — visible only when a client image is active */}
      {fullscreenImage && fullscreenImage.alt !== "logo" && (
        <button
          className="ts-bg-close"
          onClick={closeFullscreen}
          aria-label="Close background"
        >
          &#x2715;
        </button>
      )}

      {/* ── LAYER 3: Content — sharp, always on top ── */}
      <div className="ts-inner">

        {/* Quote icon */}
        <span className="ts-quote-icon">&rdquo;</span>

        {/* Section label */}
        <span className="ts-label">Success Stories</span>

        {/* Testimonial text */}
        <p className={`ts-text${fade ? " fade" : ""}`}>
          {current.text}
        </p>

        {/* Author block */}
        <div className={`ts-author${fade ? " fade" : ""}`}>
          <p className="ts-author-name">{current.name}</p>
          <p className="ts-author-role">{current.role}</p>
        </div>

        {/* Carousel row */}
        <div className="ts-carousel">

          {/* Left arrow */}
          <button
            className="ts-arrow"
            onClick={() => goTo(centerIndex - 1)}
            aria-label="Previous"
          >
            &#8592;
          </button>

          {/* Avatar flex row — 5 visible items, straight horizontal line */}
          <div className="ts-avatars">
            {visibleIndices.map((dataIndex) => (
              <Avatar
                key={dataIndex}
                index={dataIndex}
                centerIndex={centerIndex}
                onClick={goTo}
                onImageClick={openFullscreen}
              />
            ))}
          </div>

          {/* Right arrow */}
          <button
            className="ts-arrow"
            onClick={() => goTo(centerIndex + 1)}
            aria-label="Next"
          >
            &#8594;
          </button>

        </div>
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
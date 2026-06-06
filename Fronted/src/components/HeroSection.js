import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

function HeroSection() {
  const navigate = useNavigate();

  // Rotating services
  const rotatingServices = [
    "Home Cleaning",
    "Plumbing",
    "Beauty Care",
    "Electrical Work",
    "Home Repairs",
  ];

  const [currentText, setCurrentText] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % rotatingServices.length);
    }, 2200);

    return () => clearInterval(interval);
  }, [rotatingServices.length]);

  // Service chips
  const serviceChips = [
    "Cleaning",
    "Plumbing",
    "Electrical",
    "Beauty",
    "Repairs",
  ];

  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">

          {/* Badge */}
          <span className="hero-badge">
            Trusted • Verified • Affordable
          </span>

          {/* Title */}
          <h1 className="hero-title">
            Book trusted help <br />
            <span
              key={rotatingServices[currentText]}
              className="hero-animated-text"
            >
              for {rotatingServices[currentText]}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle">
            Book verified professionals for cleaning, plumbing, beauty,
            repairs, and more — all at your doorstep.
          </p>

          {/* Trust Points */}
          <div className="hero-trust">
            <span> Verified Professionals</span>
            <span> Top Rated Services</span>
            <span> Quick Booking</span>
          </div>

          {/* Buttons */}
          <div className="hero-buttons">
            <button
              className="hero-btn primary-btn"
              onClick={() => navigate("/services")}
            >
              Book a Service
            </button>

            <button
              className="hero-btn secondary-btn"
              onClick={() => navigate("/register-tasker")}
            >
              Become a Tasker
            </button>
          </div>

          {/* Service Chips */}
          <div className="hero-chips">
            {serviceChips.map((chip, index) => (
              <span
                key={index}
                className="hero-chip"
                onClick={() =>
                  navigate(`/services?query=${encodeURIComponent(chip)}`)
                }
              >
                {chip}
              </span>
            ))}
          </div>

          {/* 🔥 Premium Scroll Indicator */}
          <div
            className="scroll-indicator"
            onClick={() => {
              const section = document.getElementById("services");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <div className="scroll-mouse">
              <span className="scroll-wheel"></span>
            </div>
            <span className="scroll-text">Scroll</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
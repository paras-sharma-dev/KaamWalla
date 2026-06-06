import React, { useMemo, useState } from "react";
import "./ServicesSection.css";

function ServicesSection() {
  const [activeTab, setActiveTab] = useState("Home Repairs");
  const [showServicesPanel, setShowServicesPanel] = useState(false);
  const [showProfessionalPanel, setShowProfessionalPanel] = useState(false);

  const servicesData = {
    Assembly: [  
      "Furniture Assembly",
      "Bed Assembly",
      "Wardrobe Assembly",
      "Office Furniture Setup",
      "Table & Chair Setup",
    ],
    Mounting: [
      "TV Mounting",
      "Wall Shelf Mounting",
      "Mirror Mounting",
      "Curtain Rod Installation",
      "Wall Decor Hanging",
    ],
    Moving: [
      "House Shifting Help",
      "Packing Assistance",
      "Loading & Unloading",
      "Furniture Rearrangement",
      "Local Transport Help",
    ],
    Cleaning: [
      "Home Cleaning",
      "Bathroom Cleaning",
      "Kitchen Cleaning",
      "Sofa Cleaning",
      "Deep Cleaning",
    ],
    "Outdoor Help": [
      "Garden Cleaning",
      "Lawn Maintenance",
      "Outdoor Painting",
      "Gate Repair",
      "Terrace Cleaning",
    ],
    "Home Repairs": [
      "Door & Furniture Repair",
      "Wall Repair",
      "Sealing & Caulking",
      "Appliance Installation",
      "Window Repair",
      "Flooring & Tiling",
      "Electrical Help",
      "Plumbing Help",
      "Light Carpentry",
    ],
    Painting: [
      "Wall Painting",
      "Exterior Painting",
      "Texture Paint",
      "Whitewash",
      "Wood Polish",
    ],
    Trending: [
      "AC Service",
      "Water Purifier Service",
      "Electrician Visit",
      "Salon at Home",
      "Plumber On Demand",
    ],
  };

  const categoryIcons = {
    Assembly: "🪛",
    Mounting: "🖼️",
    Moving: "🚚",
    Cleaning: "🧹",
    "Outdoor Help": "🌿",
    "Home Repairs": "🛠",
    Painting: "🎨",
    Trending: "🔥",
  };

  const categoryDescriptions = {
    Assembly:
      "Quick and reliable assembly services for furniture, office setups, and household installations.",
    Mounting:
      "Professional mounting services for TVs, shelves, mirrors, curtains, and wall decorations.",
    Moving:
      "Safe and convenient moving help for shifting, packing, unloading, and rearranging your items.",
    Cleaning:
      "Deep and regular cleaning services for homes, kitchens, bathrooms, and furniture.",
    "Outdoor Help":
      "Outdoor maintenance and repair services for your garden, terrace, gates, and surroundings.",
    "Home Repairs":
      "Trusted professionals for plumbing, electrical, carpentry, repairs, and complete home maintenance.",
    Painting:
      "Freshen up your spaces with professional interior, exterior, and decorative painting services.",
    Trending:
      "Most in-demand home services chosen by customers for comfort, convenience, and reliability.",
  };

  const categoryImages = {
    Assembly:
      "https://images.unsplash.com/photo-1581147036324-c1c4f5d59b39?auto=format&fit=crop&w=1200&q=80",
    Mounting:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    Moving:
      "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1200&q=80",
    Cleaning:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    "Outdoor Help":
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80",
    "Home Repairs":
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    Painting:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1200&q=80",
    Trending:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80",
  };

  const categories = Object.keys(servicesData);

  const activeServices = useMemo(() => {
    return servicesData[activeTab] || [];
  }, [activeTab]);

  const handleTabChange = (cat) => {
    setActiveTab(cat);
    setShowServicesPanel(false);
    setShowProfessionalPanel(false);
  };

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <div className="services-heading-wrap">
          <span className="services-badge">Our Services</span>
          <h2 className="services-heading">
            Professional services for every home need
          </h2>
          <p className="services-subheading">
            Browse service categories, explore popular tasks, and choose trusted
            professionals for your work.
          </p>
        </div>

        <div className="services-tabs-wrapper">
          {categories.map((cat, index) => {
            const isActive = activeTab === cat;

            return (
              <button
                key={index}
                className={`service-tab ${isActive ? "active" : ""}`}
                onClick={() => handleTabChange(cat)}
              >
                <div className={`service-tab-icon ${isActive ? "active" : ""}`}>
                  {categoryIcons[cat]}
                </div>

                <span className={`service-tab-text ${isActive ? "active" : ""}`}>
                  {cat}
                </span>

                <span className="service-tab-subtext">
                  {servicesData[cat].length} services
                </span>

                <div className={`service-tab-line ${isActive ? "active" : ""}`}></div>
              </button>
            );
          })}
        </div>

        <div className="services-pills-container">
          {activeServices.map((service, index) => (
            <div key={index} className="service-pill">
              {service}
            </div>
          ))}
        </div>

        <div className="services-feature-section">
          <div className="services-image-wrap">
            <img
              src={categoryImages[activeTab]}
              alt={activeTab}
              className="services-feature-image"
            />
            <div className="services-image-overlay"></div>

            <div className="services-image-content">
              <span className="services-image-badge">
                {categoryIcons[activeTab]} {activeTab}
              </span>
              <h3 className="services-image-title">{activeTab} Services</h3>
              <p className="services-image-text">
                Trusted professionals available for quality doorstep service.
              </p>
            </div>
          </div>

          <div className="services-feature-card">
            <span className="services-card-mini-title">
              {categoryIcons[activeTab]} {activeTab}
            </span>

            <h3 className="services-card-title">{activeTab} Services</h3>

            <p className="services-card-text">
              {categoryDescriptions[activeTab]}
            </p>

            <div className="services-card-actions">
              <button
                className="services-primary-btn"
                onClick={() => {
                  setShowServicesPanel(!showServicesPanel);
                  setShowProfessionalPanel(false);
                }}
              >
                Explore Services
              </button>

              <button
                className="services-secondary-btn"
                onClick={() => {
                  setShowProfessionalPanel(!showProfessionalPanel);
                  setShowServicesPanel(false);
                }}
              >
                Book a Professional
              </button>
            </div>

            {showServicesPanel && (
              <div className="services-dropdown-panel">
                <h4 className="panel-title">Available {activeTab} Services</h4>
                <div className="panel-list">
                  {activeServices.map((service, index) => (
                    <div key={index} className="panel-item">
                      {service}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showProfessionalPanel && (
              <div className="services-dropdown-panel">
                <h4 className="panel-title">Book a Professional</h4>
                <p className="panel-text">
                  Choose a trusted professional for{" "}
                  {activeTab.toLowerCase()} services.
                </p>

                <div className="professional-mini-cards">
                  <div className="pro-card">
                    <h5>Verified Expert</h5>
                    <p>Experienced and background-checked professional.</p>
                  </div>

                  <div className="pro-card">
                    <h5>Fast Booking</h5>
                    <p>Get doorstep service quickly and easily.</p>
                  </div>

                  <div className="pro-card">
                    <h5>Affordable Price</h5>
                    <p>Transparent pricing with no hidden charges.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
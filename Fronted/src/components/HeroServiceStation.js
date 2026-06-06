import React from "react";
import { useNavigate } from "react-router-dom";

function HeroServiceSection() {
  const navigate = useNavigate();

  return (
    <section style={styles.section}>
      {/* LEFT SIDE */}
      <div style={styles.left}>
        <h1 style={styles.heading}>
          Get Trusted Professionals,
          <br />
          Affordable Doorstep Services
        </h1>

        <div style={styles.line}></div>

        <p style={styles.text}>
          KaamWalla helps you book trusted professionals for home, personal,
          and vehicle services. From cleaning and plumbing to beauty care,
          car washing, and vehicle repair, everything is available at your
          doorstep.
        </p>

       <button
       style={styles.button}
       onClick={() => navigate("/services")}
       onMouseOver={(e) => (e.target.style.backgroundColor = "#198754")}
       onMouseOut={(e) => (e.target.style.backgroundColor = "#111827")}
      >
  Explore Services →
</button>
      </div>

      {/* RIGHT SIDE IMAGES */}
      <div style={styles.right}>
        <img
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
          style={styles.imgTop}
          alt="cleaning service"
        />

        <img
          src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4"
          style={styles.imgTop}
          alt="plumbing service"
        />

        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd"
          style={styles.imgBottom}
          alt="moving service"
        />

        <img
          src="https://images.unsplash.com/photo-1517048676732-d65bc937f952"
          style={styles.imgBottom}
          alt="professional service"
        />
      </div>
    </section>
  );
}

const styles = {
  section: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "50px",
    padding: "70px 80px",
    backgroundColor: "#f5f6f8",
    flexWrap: "wrap",
  },

  left: {
    flex: 1,
    maxWidth: "560px",
  },

  heading: {
    fontSize: "54px",
    fontWeight: "800",
    color: "#1f2937",
    lineHeight: "1.15",
    marginBottom: "0",
  },

  line: {
    width: "85px",
    height: "4px",
    backgroundColor: "#198754",
    margin: "22px 0",
    borderRadius: "4px",
  },

  text: {
    fontSize: "19px",
    color: "#4b5563",
    lineHeight: "1.8",
    marginBottom: "30px",
  },

  button: {
    backgroundColor: "#111827",
    color: "white",
    border: "none",
    borderRadius: "30px",
    padding: "14px 30px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  },

  right: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
    marginTop: "20px",
  },

  imgTop: {
    width: "220px",
    height: "260px",
    objectFit: "cover",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
  },

  imgBottom: {
    width: "220px",
    height: "200px",
    objectFit: "cover",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
  },
};

export default HeroServiceSection;
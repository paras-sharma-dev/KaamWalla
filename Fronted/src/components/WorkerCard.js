import React, { useState } from "react";
import StarRating from "./StarRating";
// Tip: Use a small badge icon from a library like react-icons or a simple emoji
const VERIFIED_ICON = "✅"; 

function WorkerCard({ image, name, skill, price, trustScore = 3, isVerified = true }) {
  const [rating, setRating] = useState(trustScore);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{
        ...styles.card,
        border: isHovered ? "1px solid #22c55e" : "1px solid transparent",
        transform: isHovered ? "scale(1.02)" : "scale(1)"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      {/* IMAGE SECTION */}
      <div style={{ position: "relative" }}>
        <img
          src={image || "https://via.placeholder.com/120"}
          alt={name}
          style={styles.image}
        />
        {/* Verification Badge Overlay */}
        {isVerified && (
          <div style={styles.verifiedBadge} title="Aadhaar Verified">
            {VERIFIED_ICON} Verified
          </div>
        )}
      </div>

      {/* DETAILS SECTION */}
      <div style={styles.content}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
          <h3 style={styles.title}>Amit{name}</h3>
        </div>
        
        <p style={styles.skill}>Carpenter{skill}</p>
        
        <div style={styles.priceTag}>
          <span style={{ fontSize: "12px", color: "#666" }}>Starting at</span>
          <span style={{ fontSize: "18px", fontWeight: "bold", color: "#16a34a" }}> ₹500{price}</span>
        </div>

        {/* RATING & RANKING SCORE */}
        <div style={styles.ratingContainer}>
          <StarRating rating={rating} onRatingChange={setRating} />
          <span style={styles.ratingNumber}>({trustScore}.0)</span>
        </div>

        {/* HIRE BUTTON */}
        <button
          style={{
            ...styles.button,
            background: isHovered
              ? "linear-gradient(135deg, #4ade80, #22c55e)"
              : "linear-gradient(135deg, #22c55e, #16a34a)",
            boxShadow: isHovered
              ? "0 10px 25px rgba(34,197,94,0.4)"
              : "0 6px 16px rgba(34,197,94,0.2)",
          }}
        >
          Hire Now
          <span style={{ marginLeft: "6px", display: "inline-block", transform: isHovered ? "translateX(4px)" : "translateX(0px)", transition: "0.3s" }}>
            →
          </span>
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    alignItems: "center",
    width: "360px",
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
    padding: "15px",
    transition: "all 0.3s ease",
    margin: "10px",
  },
  image: {
    width: "100px",
    height: "100px",
    borderRadius: "15px",
    objectFit: "cover",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: "-8px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#e8f5e9",
    color: "#2e7d32",
    fontSize: "10px",
    fontWeight: "bold",
    padding: "2px 8px",
    borderRadius: "10px",
    border: "1px solid #2e7d32",
    whiteSpace: "nowrap",
  },
  content: {
    marginLeft: "20px",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  title: { margin: 0, fontSize: "17px", fontWeight: "700", color: "#1a1a1a" },
  skill: { margin: 0, color: "#717171", fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.5px" },
  priceTag: { marginTop: "4px" },
  ratingContainer: { display: "flex", alignItems: "center", marginTop: "4px" },
  ratingNumber: { marginLeft: "6px", fontSize: "13px", fontWeight: "600", color: "#ffa41c" },
  button: {
    marginTop: "12px",
    padding: "6px 15px",
    borderRadius: "12px",
    border: "none",
    color: "white",
    fontWeight: "600",
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};

export default WorkerCard;
function StarRating({ rating, onRatingChange }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => onRatingChange(star)}   // 🔥 THIS IS IMPORTANT
          style={{
            cursor: "pointer",
            fontSize: "20px",
            color: star <= rating ? "#facc15" : "#d1d5db",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;
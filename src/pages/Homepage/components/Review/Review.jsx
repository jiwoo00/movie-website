import React from "react";
import "./Review.style.css";

const Reviews = ({ review }) => {
  return (
    <div className="review">
      <h4>{review.author}</h4>

      {review.content}
    </div>
  );
};

export default Reviews;

import React from "react";
import "./card.css";

const TourCard = ({ val }) => {
  return (
    <div className="tour-card card p-2">

      {/* Image + overlays */}
      <div className="img-wrapper">
        <img src={val.image} alt={val.title} />

        {/* Wishlist */}
        <button className="wishlist-btn" aria-label="Save to wishlist">
          <i className="bi bi-heart"></i>
        </button>

        {/* Duration badge on image */}
        <span className="duration-badge">
          <i className="bi bi-clock"></i>
          {val.duration}
        </span>
      </div>

      {/* Body */}
      <div className="tour-info">
        {/* Location */}
        <span className="location-tag">
          <i className="bi bi-geo-alt-fill"></i>
          {val.location}
        </span>

        {/* Title */}
        <p className="tour-title">{val.title}</p>

        {/* Star rating */}
        <div className="rating-row">
          <span className="stars">★★★★★</span>
          <span className="rating-text">4.9 (128 reviews)</span>
        </div>
      </div>

      {/* Footer */}
      <div className="card-footer">
        <div className="price-block">
          <span className="price-from">From</span>
          <span className="price-value">
            <sup>$</sup>{val.price}
          </span>
        </div>

        <button className="book-btn">
          Book Now <i className="bi bi-arrow-right"></i>
        </button>
      </div>

    </div>
  );
};

export default TourCard;
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiStar } from "react-icons/fi";

export default function ListingCard({ listing }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="listing-card">
      <Link to={`/rooms/${listing.id}`} className="listing-card-link">
        <div className="listing-image-wrap">
          <img
            src={listing.heroImage}
            alt={listing.title}
            className="listing-image"
            loading="lazy"
          />
          {listing.isGuestFavorite && (
            <span className="listing-badge">Guest favorite</span>
          )}
        </div>

        <div className="listing-body">
          <div className="listing-top-row">
            <p className="listing-location">{listing.location}</p>
            <span className="listing-rating">
              <FiStar size={12} fill="#222" />
              {listing.rating}
            </span>
          </div>
          <p className="listing-distance">{listing.distance}</p>
          <p className="listing-dates">{listing.dates}</p>
          <p className="listing-price">
            <span className="listing-price-amount">${listing.price}</span> night
          </p>
        </div>
      </Link>

      <button
        className={"listing-like" + (liked ? " listing-like-active" : "")}
        onClick={(e) => {
          e.preventDefault();
          setLiked((l) => !l);
        }}
        aria-label={liked ? "Remove from favorites" : "Add to favorites"}
      >
        <FiHeart fill={liked ? "#FF385C" : "rgba(0,0,0,0.5)"} />
      </button>
    </article>
  );
}

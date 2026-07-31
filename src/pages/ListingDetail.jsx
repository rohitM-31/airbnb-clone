import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiStar, FiHeart, FiShare } from "react-icons/fi";
import { getListingById } from "../data/listings";
import Calendar from "../components/Calendar";

function formatDate(d) {
  if (!d) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function nightsBetween(a, b) {
  if (!a || !b) return 0;
  const ms = new Date(b) - new Date(a);
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export default function ListingDetail() {
  const { id } = useParams();
  const listing = getListingById(id);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(1);
  const [liked, setLiked] = useState(false);

  const nights = useMemo(() => nightsBetween(checkIn, checkOut), [checkIn, checkOut]);
  const cleaningFee = 65;
  const serviceFee = listing ? Math.round(listing.price * (nights || 1) * 0.14) : 0;
  const subtotal = listing ? listing.price * (nights || 0) : 0;
  const total = nights ? subtotal + cleaningFee + serviceFee : null;

  if (!listing) {
    return (
      <div className="not-found">
        <p>We couldn't find that room.</p>
        <Link to="/">Back to all homes</Link>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-container">
        <Link to="/" className="detail-back">
          <FiArrowLeft /> Back to all homes
        </Link>

        <div className="detail-title-row">
          <h1>{listing.title}</h1>
          <div className="detail-title-actions">
            <button className="detail-action-btn">
              <FiShare /> Share
            </button>
            <button
              className="detail-action-btn"
              onClick={() => setLiked((l) => !l)}
            >
              <FiHeart fill={liked ? "#FF385C" : "none"} /> Save
            </button>
          </div>
        </div>

        <div className="detail-subtitle-row">
          <span className="detail-rating">
            <FiStar size={13} fill="#222" /> {listing.rating} · {listing.reviewsCount} reviews
          </span>
          <span className="detail-dot">·</span>
          <span className="detail-location">{listing.location}</span>
          {listing.isGuestFavorite && (
            <>
              <span className="detail-dot">·</span>
              <span className="detail-favorite-tag">Guest favorite</span>
            </>
          )}
        </div>

        <div className="detail-gallery">
          {listing.images.slice(0, 5).map((img, i) => (
            <div
              key={i}
              className={"detail-gallery-cell" + (i === 0 ? " detail-gallery-hero" : "")}
            >
              <img src={img} alt={`${listing.title} photo ${i + 1}`} />
            </div>
          ))}
        </div>

        <div className="detail-main-grid">
          <div className="detail-left">
            <section className="detail-section detail-host-section">
              <div>
                <h2>
                  {listing.bedrooms}-bedroom home hosted by{" "}
                  {listing.hosts.map((h) => h.name).join(" & ")}
                </h2>
                <p className="detail-meta-line">
                  {listing.maxGuests} guests · {listing.bedrooms} bedrooms · {listing.beds} beds ·{" "}
                  {listing.baths} baths
                </p>
              </div>
              <div className="host-avatar-stack">
                {listing.hosts.map((h, i) => (
                  <img
                    key={i}
                    src={h.avatar}
                    alt={h.name}
                    className="host-avatar-sm"
                    style={{ zIndex: listing.hosts.length - i }}
                  />
                ))}
              </div>
            </section>

            <hr className="detail-divider" />

            <section className="detail-section">
              <p className="detail-description">{listing.description}</p>
            </section>

            <hr className="detail-divider" />

            <section className="detail-section">
              <h3>Offers on this stay</h3>
              <ul className="offer-list">
                {listing.offers.map((offer, i) => (
                  <li key={i} className="offer-item">
                    <span className="offer-dot" />
                    {offer}
                  </li>
                ))}
              </ul>
            </section>

            <hr className="detail-divider" />

            <section className="detail-section">
              <h3>What this place offers</h3>
              <div className="amenities-grid">
                {listing.amenities.map((a, i) => (
                  <div key={i} className="amenity-item">
                    <span className="amenity-icon">{a.icon}</span>
                    {a.label}
                  </div>
                ))}
              </div>
            </section>

            <hr className="detail-divider" />

            <section className="detail-section">
              <h3>Meet your host team</h3>
              <div className="host-team-grid">
                {listing.hosts.map((h, i) => (
                  <div className="host-team-card" key={i}>
                    <img src={h.avatar} alt={h.name} className="host-avatar-lg" />
                    <div>
                      <p className="host-team-name">
                        {h.name}
                        {h.isSuperhost && (
                          <span className="superhost-badge superhost-badge-sm">
                            ★ Superhost
                          </span>
                        )}
                      </p>
                      <p className="host-team-role">{h.role}</p>
                      <p className="host-team-bio">{h.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <hr className="detail-divider" />

            <section className="detail-section">
              <h3>
                <FiStar size={16} fill="#222" /> {listing.rating} · {listing.reviewsCount} reviews
              </h3>

              <div className="rating-breakdown">
                {Object.entries(listing.ratingBreakdown).map(([key, value]) => (
                  <div className="rating-breakdown-row" key={key}>
                    <span className="rating-breakdown-label">
                      {key === "checkIn" ? "Check-in" : key.charAt(0).toUpperCase() + key.slice(1)}
                    </span>
                    <div className="rating-bar-track">
                      <div
                        className="rating-bar-fill"
                        style={{ width: `${(value / 5) * 100}%` }}
                      />
                    </div>
                    <span className="rating-breakdown-value">{value}</span>
                  </div>
                ))}
              </div>

              <div className="review-grid">
                {listing.reviews.map((review) => (
                  <div className="review-card" key={review.id}>
                    <div className="review-header">
                      <img src={review.avatar} alt={review.name} className="review-avatar" />
                      <div>
                        <p className="review-name">{review.name}</p>
                        <p className="review-date">{review.date}</p>
                      </div>
                    </div>
                    <div className="review-stars">
                      {Array.from({ length: review.rating }, (_, i) => (
                        <FiStar key={i} size={12} fill="#222" />
                      ))}
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </div>
                ))}
              </div>
            </section>

            <hr className="detail-divider" />

            <section className="detail-section">
              <h3>{nights ? `${nights} night${nights > 1 ? "s" : ""} in ${listing.location.split(",")[0]}` : "Select dates"}</h3>
              <p className="detail-meta-line">
                {checkIn && checkOut
                  ? `${formatDate(checkIn)} – ${formatDate(checkOut)}`
                  : "Add your travel dates for exact pricing"}
              </p>
              <Calendar
                checkIn={checkIn}
                checkOut={checkOut}
                onChange={({ checkIn: ci, checkOut: co }) => {
                  setCheckIn(ci);
                  setCheckOut(co);
                }}
              />
            </section>
          </div>

          <aside className="detail-booking-card">
            <div className="booking-card-inner">
              <div className="booking-price-row">
                <span className="booking-price-amount">${listing.price}</span>
                <span className="booking-price-unit"> night</span>
                <span className="booking-rating">
                  <FiStar size={12} fill="#222" /> {listing.rating}
                </span>
              </div>

              <div className="booking-fields">
                <div className="booking-field-row">
                  <div className="booking-field">
                    <label>CHECK-IN</label>
                    <span>{checkIn ? formatDate(checkIn) : "Add date"}</span>
                  </div>
                  <div className="booking-field">
                    <label>CHECKOUT</label>
                    <span>{checkOut ? formatDate(checkOut) : "Add date"}</span>
                  </div>
                </div>
                <div className="booking-field booking-field-full">
                  <label>GUESTS</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  >
                    {Array.from({ length: listing.maxGuests }, (_, i) => i + 1).map(
                      (n) => (
                        <option key={n} value={n}>
                          {n} guest{n > 1 ? "s" : ""}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <button className="reserve-btn" disabled={!nights}>
                {nights ? "Reserve" : "Check availability"}
              </button>

              {!nights && (
                <p className="booking-note">You won't be charged yet</p>
              )}

              {nights > 0 && (
                <div className="price-breakdown">
                  <div className="price-row">
                    <span>
                      ${listing.price} x {nights} night{nights > 1 ? "s" : ""}
                    </span>
                    <span>${subtotal}</span>
                  </div>
                  <div className="price-row">
                    <span>Cleaning fee</span>
                    <span>${cleaningFee}</span>
                  </div>
                  <div className="price-row">
                    <span>Service fee</span>
                    <span>${serviceFee}</span>
                  </div>
                  <hr className="detail-divider" />
                  <div className="price-row price-row-total">
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

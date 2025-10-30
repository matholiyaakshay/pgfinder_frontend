import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MapPin, Phone, MessageCircle, Star } from "lucide-react";
import "./PGDetails.css"; // ✅ Import custom CSS file
import { api, imageUrl } from "../config";

function PGDetails() {
  const { id } = useParams();
  const [pg, setPg] = useState(null);

  useEffect(() => {
    const fetchPGDetails = async () => {
      try {
        const res = await fetch(api(`/api/pg/${id}`));
        if (!res.ok) throw new Error("Failed to fetch PG details");
        const data = await res.json();
        setPg(data);
      } catch (err) {
        console.error("❌ Error fetching PG details:", err);
      }
    };
    fetchPGDetails();
  }, [id]);

  if (!pg) {
    return <div className="loading">Loading PG details...</div>;
  }

  return (
    <div className="pg-container">
      {/* Header */}
      <div className="pg-header">
        <h1>{pg.pgName}</h1>
        <p className="pg-location">
          <MapPin size={18} /> {pg.area}, {pg.city}
        </p>
      </div>

      {/* Main Layout */}
      <div className="pg-main">
        {/* Left: Image */}
        <div className="pg-image-box">
          {pg.images && pg.images.length > 0 ? (
            <img
              src={imageUrl(pg.images[0])}
              alt="PG"
              className="pg-image"
            />
          ) : (
            <div className="no-image">No Image Available</div>
          )}
        </div>

        {/* Right: Details */}
        <div className="pg-info">
          <h2 className="pg-price">
            ₹{pg.rent} / {pg.rentType}
          </h2>
          <p>
            <strong>Type:</strong> {pg.pgType}
          </p>
          <p>
            <strong>Available Seats:</strong> {pg.availableSeats}
          </p>
          <p>
            <strong>Facilities:</strong> {pg.facilities?.join(", ")}
          </p>
          <p>
            <strong>Description:</strong> {pg.description}
          </p>

          {/* Buttons */}
          <div className="pg-buttons">
            <a href={`tel:${pg.phone}`} className="btn call">
              <Phone size={18} /> Call
            </a>
            <a
              href={`https://wa.me/${pg.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn whatsapp"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a
              href={pg.locationURL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn map"
            >
              <MapPin size={18} /> Map
            </a>
          </div>
        </div>
      </div>

      {/* Owner and Reviews */}
      <div className="pg-extra">
        <div className="pg-owner">
          <h3>Owner Details</h3>
          <p>
            <strong>Name:</strong> {pg.ownerName}
          </p>
          <p>
            <strong>Email:</strong> {pg.email}
          </p>
          <p>
            <strong>Phone:</strong> {pg.phone}
          </p>
        </div>

        <div className="pg-reviews">
          <h3>Reviews</h3>
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="star" />
            ))}
          </div>
          <p className="review-text">
            “A very clean and peaceful PG with great facilities and cooperative
            owner.”
          </p>
        </div>
      </div>
    </div>
  );
}

export default PGDetails;

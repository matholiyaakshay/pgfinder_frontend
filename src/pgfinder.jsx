import React, { useState, useEffect } from "react";
import { Search, MapPin, Users, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import "./App.css";
import { api, imageUrl } from "./config";

function PGFinder() {
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedCapacity, setSelectedCapacity] = useState("");
  const [pgs, setPGs] = useState([]);
  const [filteredPGs, setFilteredPGs] = useState([]);

  const cities = ["Ahmedabad", "Vadodara", "Surat", "Rajkot"];
  const areas = {
    Ahmedabad: ["Navrangpura", "SG Highway", "Bopal"],
    Vadodara: ["Alkapuri", "Gotri", "Fatehgunj"],
    Surat: ["Adajan", "Vesu", "Varachha"],
    Rajkot: ["Kalavad Road", "University Road", "Yagnik Road"],
  };

  // ✅ Fetch all PGs from backend (only verified are returned by backend)
  useEffect(() => {
    const fetchPGs = async () => {
      try {
        const res = await fetch(api("/api/pg"));
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setPGs(data);
        setFilteredPGs(data);
      } catch (err) {
        console.error("❌ Error fetching PGs:", err);
      }
    };
    fetchPGs();
  }, []);

  // ✅ Handle city change → clear area
  useEffect(() => {
    setSelectedArea("");
  }, [selectedCity]);

  // ✅ Filter logic
  const handleSearch = () => {
    let results = [...pgs];
    if (selectedCity)
      results = results.filter((pg) => pg.city === selectedCity);
    if (selectedArea)
      results = results.filter((pg) => pg.area === selectedArea);
    if (selectedCapacity)
      results = results.filter(
        (pg) =>
          String(pg.capacity) === String(selectedCapacity) ||
          pg.capacity?.includes(selectedCapacity)
      );
    setFilteredPGs(results);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>🏠 PG Finder</h1>
            <p>Find Your Perfect Paying Guest Accommodation</p>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <div className="search-section">
        <div className="container">
          <div className="search-box">
            {/* City */}
            <div className="form-group">
              <label>City</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Area */}
            <div className="form-group">
              <label>Area</label>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                disabled={!selectedCity}
              >
                <option value="">Select Area</option>
                {selectedCity &&
                  areas[selectedCity]?.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
              </select>
            </div>

            {/* Capacity */}
            <div className="form-group">
              <label>Capacity</label>
              <select
                value={selectedCapacity}
                onChange={(e) => setSelectedCapacity(e.target.value)}
              >
                <option value="">Select Capacity</option>
                <option value="2">2 Beds</option>
                <option value="3">3 Beds</option>
                <option value="4">4 Beds</option>
                <option value="5">5 Beds</option>
              </select>
            </div>

            <button className="btn btn-primary" onClick={handleSearch}>
              <Search size={18} /> Search
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="results-section">
        <div className="container">
          <h2>Available PGs</h2>

          <div className="pg-list">
            {filteredPGs.length > 0 ? (
              filteredPGs.map((pg) => (
                <div className="pg-card" key={pg._id}>
                  {/* Image */}
                  {pg.images && pg.images.length > 0 ? (
                    <img
                      src={imageUrl(pg.images[0])}
                      alt={pg.pgName}
                      className="pg-image"
                    />
                  ) : (
                    <div className="pg-image-placeholder">No Image</div>
                  )}

                  {/* Details */}
                  <h3>{pg.pgName}</h3>
                  <p>
                    <MapPin size={14} /> {pg.area}, {pg.city}
                  </p>
                  <p>
                    <Users size={14} /> Capacity: {pg.capacity} Beds
                  </p>
                  <p>Rent: ₹{pg.rent}</p>
                  <p>
                    <Phone size={14} /> {pg.phone}
                  </p>
                  <p>
                    <Mail size={14} /> {pg.email}
                  </p>

                  <Link to={`/pg/${pg._id}`}>
                    <button className="view-details-btn">View Details</button>
                  </Link>
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No PGs found. Try different filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 PG Finder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default PGFinder;

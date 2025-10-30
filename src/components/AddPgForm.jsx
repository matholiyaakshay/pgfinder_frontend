import React, { useState, useEffect } from "react";
import "./AddPgForm.css";
import { api } from "../config";

const AddPgForm = () => {
  const [formData, setFormData] = useState({
    ownerName: "",
    email: "",
    password: "",
    phone: "",
    whatsapp: "",
    pgName: "",
    address: "",
    locationURL: "",
    city: "",
    area: "",
    rent: "",
    rentType: "month",
    pgType: "male",
    capacity: [],
    availableSeats: "",
    facilities: [],
    description: "",
    images: [],
  });

  const [areas, setAreas] = useState([]);
  const [status, setStatus] = useState("");

  // City & area options
  const cities = {
    Ahmedabad: ["Vastrapur", "Maninagar", "Naranpura", "Gota", "Bopal"],
    Surat: ["Adajan", "Vesu", "Katargam", "Athwa"],
    Gandhinagar: ["Sector 21", "Sector 22", "Sector 23"],
  };

  useEffect(() => {
    setAreas(cities[formData.city] || []);
  }, [formData.city]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "phone" && prev.whatsapp === "same"
        ? { whatsapp: value }
        : {}),
    }));
  };

  // Handle checkbox
  const handleCheckbox = (e, field) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [field]: checked
        ? [...prev[field], value]
        : prev[field].filter((item) => item !== value),
    }));
  };

  // Handle images
  const handleImages = (e) => {
    setFormData({ ...formData, images: Array.from(e.target.files) });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    const formDataToSend = new FormData();
    for (const key in formData) {
      if (key === "images") {
        formData.images.forEach((img) => formDataToSend.append("images", img));
      } else if (Array.isArray(formData[key])) {
        formDataToSend.append(key, JSON.stringify(formData[key]));
      } else {
        formDataToSend.append(key, formData[key]);
      }
    }

    try {
      const res = await fetch(api("/api/pg/add"), {
        method: "POST",
        body: formDataToSend,
      });

      if (res.ok) {
        setStatus("✅ PG submitted! Please wait for admin verification before you can log in and manage your listing.");
        setFormData({
          ownerName: "",
          email: "",
          password: "",
          phone: "",
          whatsapp: "",
          pgName: "",
          address: "",
          locationURL: "",
          city: "",
          area: "",
          rent: "",
          rentType: "month",
          pgType: "male",
          capacity: [],
          availableSeats: "",
          facilities: [],
          description: "",
          images: [],
        });
      } else {
        setStatus("❌ Failed to add PG. Check server logs.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("❌ Server error, please try again.");
    }
  };

  return (
    <div className="pg-form-container">
      <h1 className="pg-form-title">🏠 Add Your PG Details</h1>

      <form className="pg-form" onSubmit={handleSubmit}>
        <div className="pg-grid">
          {/* Owner details */}
          <input
            name="ownerName"
            placeholder="Owner Full Name"
            value={formData.ownerName}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <div className="same-whatsapp">
            <input
              name="whatsapp"
              placeholder="WhatsApp Number"
              value={formData.whatsapp}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              onClick={() =>
                setFormData({ ...formData, whatsapp: formData.phone })
              }
            >
              Same as Phone
            </button>
          </div>

          {/* PG Info */}
          <input
            name="pgName"
            placeholder="PG Name"
            value={formData.pgName}
            onChange={handleChange}
            required
          />
          <input
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <input
            name="locationURL"
            placeholder="Google Map Location URL"
            value={formData.locationURL}
            onChange={handleChange}
            required
          />

          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          >
            <option value="">Select City</option>
            {Object.keys(cities).map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>

          <select
            name="area"
            value={formData.area}
            onChange={handleChange}
            required
          >
            <option value="">Select Area</option>
            {areas.map((area) => (
              <option key={area}>{area}</option>
            ))}
          </select>

          <input
            name="rent"
            placeholder="Rent Amount"
            value={formData.rent}
            onChange={handleChange}
            required
          />
          <select
            name="rentType"
            value={formData.rentType}
            onChange={handleChange}
          >
            <option value="month">Per Month</option>
            <option value="year">Per Year</option>
            <option value="both">Both</option>
          </select>

          <select name="pgType" value={formData.pgType} onChange={handleChange}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="mixed">Mixed</option>
          </select>

          <div className="checkbox-group">
            <label>Capacity per Room:</label>
            {[2, 3, 4, 5, 6].map((num) => (
              <label key={num}>
                <input
                  type="checkbox"
                  value={num}
                  checked={formData.capacity.includes(num.toString())}
                  onChange={(e) => handleCheckbox(e, "capacity")}
                />
                {num}
              </label>
            ))}
          </div>

          <input
            name="availableSeats"
            type="number"
            placeholder="Available Seats"
            value={formData.availableSeats}
            onChange={handleChange}
            required
          />

          <div className="checkbox-group">
            <label>Facilities:</label>
            {[
              "Wi-Fi",
              "AC",
              "Food",
              "Laundry",
              "Parking",
              "Hot Water",
              "Generator",
              "Elevator",
            ].map((f) => (
              <label key={f}>
                <input
                  type="checkbox"
                  value={f}
                  checked={formData.facilities.includes(f)}
                  onChange={(e) => handleCheckbox(e, "facilities")}
                />
                {f}
              </label>
            ))}
          </div>

          <textarea
            name="description"
            placeholder="About PG"
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>

          <label>Upload Images:</label>
          <input type="file" multiple onChange={handleImages} />
        </div>

        <button type="submit" className="pg-submit-btn">
          Submit
        </button>
      </form>

      {status && <p className="pg-status">{status}</p>}
    </div>
  );
};

export default AddPgForm;

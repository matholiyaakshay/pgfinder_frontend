import React, { useState } from "react";
import "./VendorPanel.css";

function VendorPanel({ vendor }) {
  const [formData, setFormData] = useState({ ...vendor });
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  // handle normal inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // handle array fields (facilities, capacity, images)
  const handleArrayChange = (name, index, value) => {
    const updatedArray = [...(formData[name] || [])];
    updatedArray[index] = value;
    setFormData((prev) => ({ ...prev, [name]: updatedArray }));
  };

  const addArrayItem = (name) => {
    setFormData((prev) => ({
      ...prev,
      [name]: [...(prev[name] || []), ""],
    }));
  };

  const removeArrayItem = (name, index) => {
    const updatedArray = [...(formData[name] || [])];
    updatedArray.splice(index, 1);
    setFormData((prev) => ({ ...prev, [name]: updatedArray }));
  };

  const handleSave = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/vendor/update/${formData._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Data updated successfully!");
        setFormData(data.vendor); // ✅ reflect updated DB data
        setEditing(false);
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error while saving data");
    }
  };

  return (
    <div className="vendor-dashboard">
      <div className="vendor-header">
        <h1>🏠 Vendor Dashboard</h1>
        <p>Welcome, {formData.ownerName}</p>
      </div>

      {/* Personal Info */}
      <div className="vendor-section">
        <h2>Personal Information</h2>
        <div className="info-grid">
          <label>Owner Name:</label>
          <input
            name="ownerName"
            value={formData.ownerName || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>Email:</label>
          <input name="email" value={formData.email || ""} disabled />

          <label>Phone:</label>
          <input
            name="phone"
            value={formData.phone || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>WhatsApp:</label>
          <input
            name="whatsapp"
            value={formData.whatsapp || ""}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>
      </div>

      {/* PG Info */}
      <div className="vendor-section">
        <h2>PG Information</h2>
        <div className="info-grid">
          <label>PG Name:</label>
          <input
            name="pgName"
            value={formData.pgName || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>Address:</label>
          <input
            name="address"
            value={formData.address || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>City:</label>
          <input
            name="city"
            value={formData.city || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>Area:</label>
          <input
            name="area"
            value={formData.area || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>Rent:</label>
          <input
            name="rent"
            value={formData.rent || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>Rent Type:</label>
          <input
            name="rentType"
            value={formData.rentType || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>PG Type:</label>
          <input
            name="pgType"
            value={formData.pgType || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>Available Seats:</label>
          <input
            name="availableSeats"
            value={formData.availableSeats || ""}
            onChange={handleChange}
            disabled={!editing}
          />

          <label>Map URL:</label>
          <input
            name="locationURL"
            value={formData.locationURL || ""}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>
      </div>

      {/* Capacity Section */}
      <div className="vendor-section">
        <h2>Capacity</h2>
        {formData.capacity?.map((cap, i) => (
          <div key={i} className="array-item">
            <input
              value={cap}
              onChange={(e) => handleArrayChange("capacity", i, e.target.value)}
              disabled={!editing}
            />
            {editing && (
              <button
                className="remove-btn"
                onClick={() => removeArrayItem("capacity", i)}
              >
                ❌
              </button>
            )}
          </div>
        ))}
        {editing && (
          <button className="add-btn" onClick={() => addArrayItem("capacity")}>
            ➕ Add Capacity
          </button>
        )}
      </div>

      {/* Facilities */}
      <div className="vendor-section">
        <h2>Facilities</h2>
        {formData.facilities?.map((facility, i) => (
          <div key={i} className="array-item">
            <input
              value={facility}
              onChange={(e) =>
                handleArrayChange("facilities", i, e.target.value)
              }
              disabled={!editing}
            />
            {editing && (
              <button
                className="remove-btn"
                onClick={() => removeArrayItem("facilities", i)}
              >
                ❌
              </button>
            )}
          </div>
        ))}
        {editing && (
          <button
            className="add-btn"
            onClick={() => addArrayItem("facilities")}
          >
            ➕ Add Facility
          </button>
        )}
      </div>

      {/* Images */}
      <div className="vendor-section">
        <h2>Images (URLs)</h2>
        {formData.images?.map((img, i) => (
          <div key={i} className="array-item">
            <input
              value={img}
              onChange={(e) => handleArrayChange("images", i, e.target.value)}
              disabled={!editing}
            />
            {editing && (
              <button
                className="remove-btn"
                onClick={() => removeArrayItem("images", i)}
              >
                ❌
              </button>
            )}
          </div>
        ))}
        {editing && (
          <button className="add-btn" onClick={() => addArrayItem("images")}>
            ➕ Add Image URL
          </button>
        )}
      </div>

      {/* Description */}
      <div className="vendor-section">
        <h2>Description</h2>
        <textarea
          name="description"
          value={formData.description || ""}
          onChange={handleChange}
          disabled={!editing}
        />
      </div>

      {/* Buttons */}
      <div className="vendor-actions">
        {editing ? (
          <>
            <button onClick={handleSave} className="save-btn">
              💾 Save Changes
            </button>
            <button onClick={() => setEditing(false)} className="cancel-btn">
              ❌ Cancel
            </button>
          </>
        ) : (
          <button onClick={() => setEditing(true)} className="edit-btn">
            ✏️ Edit Info
          </button>
        )}
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default VendorPanel;

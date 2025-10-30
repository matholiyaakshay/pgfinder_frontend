import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";
import { api } from "../config";

function AdminDashboard({ token }) {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifyingId, setVerifyingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await fetch(api("/api/admin/vendors"), {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          if (res.status === 401) {
            localStorage.removeItem("adminToken");
            window.location.reload();
            return;
          }
          const err = await res.json().catch(() => ({}));
          throw new Error(err.message || `Failed to load vendors (${res.status})`);
        }
        const data = await res.json();
        setVendors(Array.isArray(data) ? data : []);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching vendors:", error);
        setError(error.message || "Error fetching vendors");
        setVendors([]);
        setLoading(false);
      }
    };
    fetchVendors();
  }, [token]);

  const handleVerify = async (pgId) => {
    try {
      setVerifyingId(pgId);
      const res = await fetch(
        api(`/api/admin/pgs/${pgId}/verify`),
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem("adminToken");
          window.location.reload();
          return;
        }
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to verify");
      }
      const { pg } = await res.json();
      setVendors((prev) => prev.map((v) => (v._id === pg._id ? pg : v)));
    } catch (e) {
      console.error(e);
      alert(e.message);
    } finally {
      setVerifyingId(null);
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-loading">
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );
  }

  const totalPGs = vendors.length;
  const uniqueCities = new Set(vendors.map((v) => v.city)).size;
  const uniqueOwners = new Set(vendors.map((v) => v.ownerName)).size;

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>🏢 Admin Dashboard</h1>
        <p>Welcome, Super Admin 👋</p>
      </header>

      <div className="admin-stats">
        <div className="stat-card blue">
          <h2>{totalPGs}</h2>
          <p>Total PGs</p>
        </div>
        <div className="stat-card green">
          <h2>{uniqueCities}</h2>
          <p>Cities Covered</p>
        </div>
        <div className="stat-card purple">
          <h2>{uniqueOwners}</h2>
          <p>Total Owners</p>
        </div>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Owner Name</th>
              <th>PG Name</th>
              <th>City</th>
              <th>Area</th>
              <th>Rent</th>
              <th>PG Type</th>
              <th>Phone</th>
              <th>Created At</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {(Array.isArray(vendors) ? vendors : []).map((v) => (
              <tr key={v._id}>
                <td>{v.ownerName}</td>
                <td>{v.pgName}</td>
                <td>{v.city}</td>
                <td>{v.area}</td>
                <td>₹{v.rent}</td>
                <td>{v.pgType}</td>
                <td>{v.phone}</td>
                <td>{new Date(v.createdAt).toLocaleDateString()}</td>
                <td>{v.verified ? "Verified" : "Pending"}</td>
                <td>
                  {!v.verified && (
                    <button
                      className="verify-btn"
                      disabled={verifyingId === v._id}
                      onClick={() => handleVerify(v._id)}
                    >
                      {verifyingId === v._id ? "Verifying..." : "Verify"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="admin-footer">
        © {new Date().getFullYear()} PG Finder Admin Panel
      </footer>
    </div>
  );
}

export default AdminDashboard;

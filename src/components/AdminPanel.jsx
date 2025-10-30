import React, { useState } from "react";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

function AdminPanel() {
  const [adminToken, setAdminToken] = useState(
    localStorage.getItem("adminToken")
  );

  return (
    <div>
      {!adminToken ? (
        <AdminLogin setAdminToken={setAdminToken} />
      ) : (
        <AdminDashboard token={adminToken} />
      )}
    </div>
  );
}

export default AdminPanel;

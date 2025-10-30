import { StrictMode } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AddPgForm from "./components/AddPgForm.jsx";
import VendorLogin from "./components/vendorLogin.jsx";
import PGDetails from "./components/PGDetails.jsx";
import AdminPanel from "./components/AdminPanel.jsx";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/listing" element={<AddPgForm />} />
      <Route path="/vendorlogin" element={<VendorLogin />} />
      <Route path="/pg/:id" element={<PGDetails />} />
      <Route path="/admin" element={<AdminPanel />} />{" "}
      {/* new URL and component */}
    </Routes>
  </BrowserRouter>
);

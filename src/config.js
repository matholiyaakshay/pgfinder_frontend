// ✅ api.js
// Handles API base URL automatically for local & deployed environments

// Determine API base URL
const API_BASE_URL =
  import.meta.env?.VITE_API_BASE_URL || // for Vite
  process.env.REACT_APP_API_BASE_URL || // for CRA
  "https://pgfinder-backend.onrender.com"; // default (Render deployment)

// ✅ Utility function to build full API URLs
export function api(path) {
  return `${API_BASE_URL}${path.startsWith("/") ? path : "/" + path}`;
}

// ✅ Utility for serving images from backend
export function imageUrl(relativePath) {
  if (!relativePath) return "";
  return `${API_BASE_URL}${
    relativePath.startsWith("/") ? relativePath : "/" + relativePath
  }`;
}

// ✅ Export the base URL if needed directly
export { API_BASE_URL };

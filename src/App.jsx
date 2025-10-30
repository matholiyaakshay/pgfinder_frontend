import React from "react";

import PGFinder from "./pgfinder";
import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/listing"); // new URL where About component will show
  };

  const handleClick1 = () => {
    navigate("/vendorlogin"); // new URL where About component will show
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* <h1>PG Listing Form</h1>
      <AddPgForm /> */}
      <button
        onClick={handleClick}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add PG
      </button>

      <button
        onClick={handleClick1}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Login
      </button>

      <PGFinder />
    </div>
  );
}

export default App;

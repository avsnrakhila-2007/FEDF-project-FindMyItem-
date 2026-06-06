import React from "react";

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg px-4 shadow"
      style={{
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        height: "80px",
      }}
    >
      <h3
        style={{
          color: "white",
          fontWeight: "700",
          margin: 0,
          fontFamily: "'Poppins', sans-serif",
          letterSpacing: "1px",
        }}
      >
        🏨 Hotel Lost & Found Management
      </h3>

      <div className="ms-auto text-white">
        Welcome, Admin 👋
      </div>
    </nav>
  );
}
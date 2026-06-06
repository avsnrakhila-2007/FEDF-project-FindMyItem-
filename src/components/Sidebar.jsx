import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        background:
          "linear-gradient(180deg, #1e2329 0%, #111827 100%)",
        padding: "20px",
      }}
    >
      {/* Logo */}
      <div className="text-center mb-4">
        <div
          style={{
            fontSize: "45px",
            marginBottom: "5px",
          }}
        >
          🏨
        </div>

        <h3
          style={{
            color: "#f4c430",
            fontWeight: "700",
            marginBottom: "20px",
          }}
        >
          FindMyItem
        </h3>
      </div>

      {/* Menu */}
      <div className="d-flex flex-column gap-2">

        <Link className="btn btn-outline-light py-2" to="/dashboard">
          Dashboard
        </Link>

        <Link className="btn btn-outline-light py-2" to="/lostlogform">
          Lost Items
        </Link>

        <Link className="btn btn-outline-light py-2" to="/founditemlist">
          Found Items
        </Link>

        <Link className="btn btn-outline-light py-2" to="/matchsearch">
          Match Search
        </Link>

        <Link className="btn btn-outline-light py-2" to="/guestinquiry">
          Guest Inquiry
        </Link>

        <Link className="btn btn-outline-light py-2" to="/courierform">
          Courier
        </Link>

        <Link className="btn btn-outline-light py-2" to="/historyexport">
          History
        </Link>

        <Link className="btn btn-outline-light py-2" to="/notification">
          Notifications
        </Link>

        <Link className="btn btn-outline-light py-2" to="/adminpanel">
          Admin
        </Link>

      </div>
    </div>
  );
}
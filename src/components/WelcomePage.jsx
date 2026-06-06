import React from "react";
import { Link } from "react-router-dom";

export default function WelcomePage() {
  return (
    <div
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="text-center text-white p-5"
        style={{
          background: "rgba(0,0,0,0.6)",
          borderRadius: "20px",
          width: "600px",
        }}
      >
        <h1 className="display-4 fw-bold text-warning">
          FindMyItem
        </h1>

        <p className="lead">
          Hotel Lost & Found Management System
        </p>

        <div className="mt-4">
          <Link
            to="/login"
            className="btn btn-warning btn-lg me-3"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="btn btn-outline-light btn-lg"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
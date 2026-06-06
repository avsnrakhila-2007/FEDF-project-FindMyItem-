import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      user.name &&
      user.email &&
      user.password
    ) {
      navigate("/dashboard");
    } else {
      alert("Fill all fields");
    }
  };

  return (
    <div
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267')",
        backgroundSize: "cover",
        minHeight: "100vh",
      }}
      className="d-flex justify-content-center align-items-center"
    >
      <div className="card shadow p-4" style={{ width: "450px" }}>
        <h2 className="text-center mb-4">Create Account</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Name"
            value={user.name}
            onChange={(e) =>
              setUser({ ...user, name: e.target.value })
            }
          />

          <input
            className="form-control mb-3"
            type="email"
            placeholder="Email"
            value={user.email}
            onChange={(e) =>
              setUser({ ...user, email: e.target.value })
            }
          />

          <input
            className="form-control mb-3"
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={(e) =>
              setUser({ ...user, password: e.target.value })
            }
          />

          <button
            className="btn btn-success w-100"
            type="submit"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
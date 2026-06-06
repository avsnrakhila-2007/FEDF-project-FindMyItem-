import React, { useState } from "react";

export default function CourierForm({ onSave }) {
  const [courier, setCourier] = useState({
    id: "",
    company: "",
    status: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSave) {
      onSave(courier);
    }

    alert("Courier Record Saved!");

    setCourier({
      id: "",
      company: "",
      status: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "30px",
      }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
        }}
      >
        <h2 className="text-primary mb-4">
          📦 Courier Management
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Courier ID"
              value={courier.id}
              onChange={(e) =>
                setCourier({
                  ...courier,
                  id: e.target.value,
                })
              }
            />
          </div>

          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Company"
              value={courier.company}
              onChange={(e) =>
                setCourier({
                  ...courier,
                  company: e.target.value,
                })
              }
            />
          </div>

          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Status"
              value={courier.status}
              onChange={(e) =>
                setCourier({
                  ...courier,
                  status: e.target.value,
                })
              }
            />
          </div>

          <button
            className="btn btn-primary"
            type="submit"
          >
            Save Courier
          </button>

        </form>
      </div>
    </div>
  );
}
import React, { useState } from "react";

export default function GuestInquiry({ items }) {
  const [inquiry, setInquiry] = useState({
    guestName: "",
    item: "",
  });

  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = items.find(
      (i) =>
        i.description.toLowerCase() ===
        inquiry.item.toLowerCase()
    );

    if (found) {
      setResult(
        `${inquiry.guestName} asked about ${inquiry.item}.
Status: ${found.status}
Room: ${found.roomNumber}
Date: ${found.dateLost}`
      );
    } else {
      setResult(
        `${inquiry.item} not found in records.`
      );
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1578683010236-d716f9a3f461')",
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
          🏨 Guest Inquiry
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="row">

            <div className="col-md-6 mb-3">
              <input
                className="form-control"
                placeholder="Guest Name"
                value={inquiry.guestName}
                onChange={(e) =>
                  setInquiry({
                    ...inquiry,
                    guestName: e.target.value,
                  })
                }
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                className="form-control"
                placeholder="Item Description"
                value={inquiry.item}
                onChange={(e) =>
                  setInquiry({
                    ...inquiry,
                    item: e.target.value,
                  })
                }
              />
            </div>

          </div>

          <button
            className="btn btn-primary"
            type="submit"
          >
            Search
          </button>
        </form>

        {result && (
          <div className="alert alert-info mt-4">
            {result}
          </div>
        )}
      </div>
    </div>
  );
}
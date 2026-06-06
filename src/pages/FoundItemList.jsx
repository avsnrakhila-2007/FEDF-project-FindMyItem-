import React from "react";

export default function FoundItemList({ items }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1445019980597-93fa8acb246c')",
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
          🏨 Found Items List
        </h2>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Item</th>
              <th>Status</th>
              <th>Room</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>
                <td>{item.roomNumber}</td>
                <td>{item.dateLost}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {items.length === 0 && (
          <div className="alert alert-info">
            No items found.
          </div>
        )}
      </div>
    </div>
  );
}
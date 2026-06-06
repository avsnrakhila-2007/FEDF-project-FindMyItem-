import React, { useState } from "react";

export default function MatchSearch({ items }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    const filtered = items.filter((item) =>
      item.description
        .toLowerCase()
        .includes(query.toLowerCase())
    );

    setResults(filtered);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267')",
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
          🔍 Match Search
        </h2>

        <div className="row mb-3">

          <div className="col-md-9">
            <input
              className="form-control"
              placeholder="Search item..."
              value={query}
              onChange={(e) =>
                setQuery(e.target.value)
              }
            />
          </div>

          <div className="col-md-3">
            <button
              className="btn btn-primary w-100"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>

        </div>

        <table className="table table-striped">

          <thead>
            <tr>
              <th>Item</th>
              <th>Status</th>
              <th>Room</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {results.map((item) => (
              <tr key={item.id}>
                <td>{item.description}</td>
                <td>{item.status}</td>
                <td>{item.roomNumber}</td>
                <td>{item.dateLost}</td>
              </tr>
            ))}
          </tbody>

        </table>

        {results.length === 0 && query && (
          <div className="alert alert-warning">
            No matching items found.
          </div>
        )}
      </div>
    </div>
  );
}
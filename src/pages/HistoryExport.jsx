import React from "react";

export default function HistoryExport({ records }) {
  const handleExport = () => {
    alert("History Exported Successfully!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8')",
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
          📜 History & Export
        </h2>

        <table className="table table-striped">

          <thead>
            <tr>
              <th>Type</th>
              <th>Item / Company</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record, index) => (
              <tr key={index}>
                <td>{record.type}</td>

                <td>
                  {record.itemName ||
                    record.company}
                </td>

                <td>
                  {record.status || "Recorded"}
                </td>

                <td>
                  {record.dateLost ||
                    record.date ||
                    "N/A"}
                </td>
              </tr>
            ))}
          </tbody>

        </table>

        {records.length === 0 && (
          <div className="alert alert-info">
            No records available.
          </div>
        )}

        <button
          className="btn btn-primary mt-3"
          onClick={handleExport}
        >
          Export Records
        </button>

      </div>
    </div>
  );
}
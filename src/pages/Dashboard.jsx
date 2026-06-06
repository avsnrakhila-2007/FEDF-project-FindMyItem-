import React from "react";

export default function Dashboard({
  items = [],
  historyData = [],
  notifications = [],
}) {
  const lostItems = items.filter(
    (item) => item.status === "Lost"
  ).length;

  const foundItems = items.length;

  const courierRecords = historyData.filter(
    (record) => record.type === "Courier"
  ).length;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "30px",
      }}
    >
      <div className="card p-4">
        <h1 className="mb-4">
          🏨 Hotel Lost & Found Dashboard
        </h1>

        <div className="row g-4">

          <div className="col-md-3">
            <div className="card text-center p-3">
              <h5>Total Lost Items</h5>
              <h1 className="text-danger">
                {lostItems}
              </h1>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              <h5>Found Items</h5>
              <h1 className="text-success">
                {foundItems}
              </h1>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              <h5>Courier Records</h5>
              <h1 className="text-primary">
                {courierRecords}
              </h1>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              <h5>Notifications</h5>
              <h1 className="text-warning">
                {notifications.length}
              </h1>
            </div>
          </div>

        </div>

        <div className="mt-5">
          <h3>Recent Notifications</h3>

          <ul className="list-group">
            {notifications.map((note, index) => (
              <li
                key={index}
                className="list-group-item"
              >
                {note}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
import React from "react";

export default function Notification({
  notifications,
  setNotifications,
}) {
  const addNotification = () => {
    setNotifications([
      ...notifications,
      "New System Notification",
    ]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1564501049412-61c2a3083791')",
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
          🔔 Notifications
        </h2>

        <button
          className="btn btn-primary mb-3"
          onClick={addNotification}
        >
          Add Notification
        </button>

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

        {notifications.length === 0 && (
          <div className="alert alert-info mt-3">
            No notifications available.
          </div>
        )}
      </div>
    </div>
  );
}
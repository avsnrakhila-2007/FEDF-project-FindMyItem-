import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import WelcomePage from "./components/WelcomePage";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import LostLogForm from "./pages/LostLogForm";
import FoundItemList from "./pages/FoundItemList";
import MatchSearch from "./pages/MatchSearch";
import GuestInquiry from "./pages/GuestInquiry";
import CourierForm from "./pages/CourierForm";
import HistoryExport from "./pages/HistoryExport";
import Notification from "./pages/Notification";
import AdminPanel from "./pages/AdminPanel";

function App() {
  // Shared Items
  const [items, setItems] = useState([
    {
      id: 1,
      description: "Wallet",
      status: "Unclaimed",
      roomNumber: "101",
      dateLost: "2026-06-01",
    },
    {
      id: 2,
      description: "Umbrella",
      status: "Returned",
      roomNumber: "202",
      dateLost: "2026-06-02",
    },
  ]);

  // Shared History
  const [historyData, setHistoryData] = useState([]);

  // Shared Notifications
  const [notifications, setNotifications] = useState([
    "System Started",
  ]);

  // Lost Item Save
  const addLostItemRecord = (record) => {
    const newItem = {
      id: items.length + 1,
      description: record.itemName,
      status: "Lost",
      roomNumber: record.roomNumber,
      dateLost: record.dateLost,
    };

    setItems((prev) => [...prev, newItem]);

    setHistoryData((prev) => [
      ...prev,
      {
        type: "Lost Item",
        ...record,
      },
    ]);

    setNotifications((prev) => [
      ...prev,
      `Lost item reported: ${record.itemName} by ${record.guestName}`,
    ]);
  };

  // Courier Save
  const addCourierRecord = (record) => {
    setHistoryData((prev) => [
      ...prev,
      {
        type: "Courier",
        ...record,
      },
    ]);

    setNotifications((prev) => [
      ...prev,
      `Courier update: ${record.company} - ${record.status}`,
    ]);
  };

  // Common Layout
  const PageLayout = ({ children }) => (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          marginLeft: "240px",
          width: "calc(100% - 240px)",
          minHeight: "100vh",
        }}
      >
        <Navbar />
        {children}
      </div>
    </div>
  );

  return (
    <Routes>
      {/* Welcome */}
      <Route path="/" element={<WelcomePage />} />

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Signup */}
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <PageLayout>
            <Dashboard
              items={items}
              historyData={historyData}
              notifications={notifications}
            />
          </PageLayout>
        }
      />

      {/* Lost Items */}
      <Route
        path="/lostlogform"
        element={
          <PageLayout>
            <LostLogForm onSave={addLostItemRecord} />
          </PageLayout>
        }
      />

      {/* Found Items */}
      <Route
        path="/founditemlist"
        element={
          <PageLayout>
            <FoundItemList items={items} />
          </PageLayout>
        }
      />

      {/* Match Search */}
      <Route
        path="/matchsearch"
        element={
          <PageLayout>
            <MatchSearch items={items} />
          </PageLayout>
        }
      />

      {/* Guest Inquiry */}
      <Route
        path="/guestinquiry"
        element={
          <PageLayout>
            <GuestInquiry items={items} />
          </PageLayout>
        }
      />

      {/* Courier */}
      <Route
        path="/courierform"
        element={
          <PageLayout>
            <CourierForm onSave={addCourierRecord} />
          </PageLayout>
        }
      />

      {/* History */}
      <Route
        path="/historyexport"
        element={
          <PageLayout>
            <HistoryExport records={historyData} />
          </PageLayout>
        }
      />

      {/* Notifications */}
      <Route
        path="/notification"
        element={
          <PageLayout>
            <Notification
              notifications={notifications}
              setNotifications={setNotifications}
            />
          </PageLayout>
        }
      />

      {/* Admin */}
      <Route
        path="/adminpanel"
        element={
          <PageLayout>
            <AdminPanel />
          </PageLayout>
        }
      />
    </Routes>
  );
}

export default App;
"use client";

import ProtectedRoute from "../components/ProtectedRoute";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <ProtectedRoute>
      <div style={{ padding: 20 }}>
        <h2>Dashboard</h2>
        <p>Name: {user.name}</p>
        <p>Role: {user.role}</p>
      </div>
    </ProtectedRoute>
  );
}
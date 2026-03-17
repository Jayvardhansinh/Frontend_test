"use client";

import { useEffect, useState } from "react";
import { getAppointments } from "@/services/api";
import ProtectedRoute from "../components/ProtectedRoute";

export default function Appointments() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    getAppointments().then(setData);
  }, []);

  return (
    <ProtectedRoute>
      <div style={{ padding: 20 }}>
        <h2>My Appointments</h2>

        {data.map((a) => (
          <div key={a.id}>
            <p>{a.date} - {a.status}</p>
          </div>
        ))}
      </div>
    </ProtectedRoute>
  );
}
"use client";

import { useEffect, useState } from "react";
import { getDoctorQueue } from "@/services/api";

export default function Doctor() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    getDoctorQueue().then(setData);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Doctor Queue</h2>

      {data.map((d) => (
        <div key={d.appointmentId}>
          <p>{d.patientName} - Token {d.tokenNumber}</p>
        </div>
      ))}
    </div>
  );
}
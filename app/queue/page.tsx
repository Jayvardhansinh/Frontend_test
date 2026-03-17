"use client";

import { useEffect, useState } from "react";
import { getQueue, updateQueue } from "@/services/api";

export default function Queue() {
  const [data, setData] = useState<any[]>([]);

  const load = async () => {
    const today = new Date().toISOString().split("T")[0];
    const res = await getQueue(today);
    setData(res);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Queue</h2>

      {data.map((q) => (
        <div key={q.id}>
          <p>Token: {q.tokenNumber} - {q.status}</p>

          <button onClick={() => updateQueue(q.id, "in_progress")}>Start</button>
          <button onClick={() => updateQueue(q.id, "done")}>Done</button>
        </div>
      ))}
    </div>
  );
}
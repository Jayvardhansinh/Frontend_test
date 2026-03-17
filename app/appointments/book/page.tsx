"use client";

import { useState } from "react";
import { bookAppointment } from "@/services/api";

export default function Book() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const book = async () => {
    await bookAppointment(date, time);
    alert("Booked!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Book Appointment</h2>

      <input type="date" onChange={(e) => setDate(e.target.value)} />
      <br /><br />

      <input placeholder="Time Slot" onChange={(e) => setTime(e.target.value)} />
      <br /><br />

      <button onClick={book}>Book</button>
    </div>
  );
}
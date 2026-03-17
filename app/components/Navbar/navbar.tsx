"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <div style={{ padding: 10, background: "#eee" }}>
      <Link href="/dashboard">Dashboard | </Link>
      <Link href="/appointments">Appointments | </Link>
      <Link href="/appointments/book">Book | </Link>
      <Link href="/queue">Queue | </Link>
      <Link href="/doctor">Doctor</Link>
    </div>
  );
}
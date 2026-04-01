"use client"

import Link from "next/link"

export default function Header() {
  return (
    <header style={{
      padding: "1rem",
      background: "#333",
      color: "white",
      display: "flex",
      gap: "1rem"
    }}>
      <h2>Pet Gallery</h2>

      <nav style={{ marginLeft: "auto" }}>
        <Link href="/" style={{ marginRight: "1rem", color: "white" }}>
          Home
        </Link>
        <Link href="/register" style={{ marginRight: "1rem", color: "white" }}>
          Register
        </Link>
        <Link href="/about" style={{ color: "white" }}>
          About
        </Link>
      </nav>
    </header>
  )
}
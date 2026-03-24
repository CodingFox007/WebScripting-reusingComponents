"use client"

import Link from "next/link"

export default function Header() {
  return (
    <header style={{ padding: "1rem", background: "#f0f0f0" }}>
      <h1>Pet Gallery</h1>
      <p>Some very good pets</p>
      <nav>
        <Link href="/" style={{ marginRight: "1rem", color: "blue", textDecoration: "underline" }}>
          Home
        </Link>
        <Link href="./register" style={{ color: "blue", textDecoration: "underline" }}>
          Register
        </Link>
      </nav>
    </header>
  )
}
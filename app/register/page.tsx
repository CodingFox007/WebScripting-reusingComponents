"use client"

import { useState } from "react"
import Header from "../components/Header"
type FormData = {
  username: string
  email: string
  password: string
}

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
  })

  const [submittedData, setSubmittedData] = useState<FormData | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmittedData(formData)
  }

  return (
    <div style={{ background: "#1a1a1a", minHeight: "100vh" }}>
      <Header />
      <main style={{ background: "#383838", maxWidth: "400px", margin: "2rem auto", fontFamily: "sans-serif" }}>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Username:
            <input type="text" name="username" value={formData.username} onChange={handleChange} required />
          </label>
          <br /><br />
          <label>
            Email:
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>
          <br /><br />
          <label>
            Password:
            <input type="password" name="password" value={formData.password} onChange={handleChange} required />
          </label>
          <br /><br />
          <button type="submit">Register</button>
        </form>

        {submittedData && (
          <div style={{ marginTop: "2rem", padding: "1rem" }}>
            <h2>Submitted Data</h2>
            <pre>{JSON.stringify(submittedData, null, 2)}</pre>
          </div>
        )}
      </main>
    </div>
  )
}
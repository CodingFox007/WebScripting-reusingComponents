import Header from "../components/Header"

export default function AboutPage() {
  return (
    <div style={{ background: "#2b2b2b", minHeight: "100vh" }}>
      <Header />

      <main style={{ padding: "2rem" }}>
        <h1>About This Site</h1>
        <p>This site displays a collection of adorable pets.</p>
        <p>This website is also a simple React + Next.js project.</p>
      </main>
    </div>
  )
}
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Live Sustainably, Impact the Planet</h1>
          <p>Discover practical ways to reduce your environmental footprint and embrace a more sustainable lifestyle.</p>
          <button className="btn btn-primary">Get Started</button>
        </div>
        <div className="hero-image">
          <div className="placeholder-image">🌍 🌿 ♻️</div>
        </div>
      </div>
    </section>
  )
}

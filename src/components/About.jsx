import './About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2>About Living Lightly</h2>
        <div className="about-content">
          <div className="about-card">
            <div className="icon">🌱</div>
            <h3>What is Living Lightly?</h3>
            <p>Living Lightly is about making conscious choices that minimize your environmental impact. It's not about perfection—it's about progress and making sustainable decisions in your daily life.</p>
          </div>
          <div className="about-card">
            <div className="icon">🌍</div>
            <h3>Why It Matters</h3>
            <p>Our planet faces unprecedented environmental challenges. Individual actions matter. By adopting sustainable practices, you contribute to a healthier planet for future generations.</p>
          </div>
          <div className="about-card">
            <div className="icon">💪</div>
            <h3>Your Impact</h3>
            <p>Every small change adds up. From reducing waste to conserving energy, your choices create a ripple effect that inspires others and contributes to global sustainability.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

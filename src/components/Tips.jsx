import './Tips.css'

export default function Tips() {
  const tips = [
    {
      icon: '♻️',
      title: 'Reduce Waste',
      description: 'Practice the 3 Rs: Reduce, Reuse, Recycle. Start by minimizing single-use plastics and choosing reusable alternatives.'
    },
    {
      icon: '💡',
      title: 'Save Energy',
      description: 'Switch to LED bulbs, unplug devices when not in use, and consider renewable energy sources for your home.'
    },
    {
      icon: '🚴',
      title: 'Eco-Friendly Transport',
      description: 'Walk, bike, or use public transport when possible. Reduce your carbon footprint from commuting.'
    },
    {
      icon: '🌱',
      title: 'Grow Your Own',
      description: 'Start a garden, even small herbs on a windowsill. Growing your own food reduces transportation emissions.'
    },
    {
      icon: '💧',
      title: 'Conserve Water',
      description: 'Fix leaks, take shorter showers, and collect rainwater for plants. Every drop counts!'
    },
    {
      icon: '🍃',
      title: 'Eat Sustainably',
      description: 'Reduce meat consumption, buy local and seasonal produce, and minimize food waste in your kitchen.'
    }
  ]

  return (
    <section className="tips" id="tips">
      <div className="container">
        <h2>Sustainability Tips</h2>
        <div className="tips-grid">
          {tips.map((tip, index) => (
            <div key={index} className="tip-card">
              <div className="tip-icon">{tip.icon}</div>
              <h3>{tip.title}</h3>
              <p>{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

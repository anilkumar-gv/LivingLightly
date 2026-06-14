import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <h1 className="logo">🌱 Living Lightly</h1>
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#tips">Tips</a>
            <a href="#newsletter">Newsletter</a>
          </nav>
        </div>
      </div>
    </header>
  )
}

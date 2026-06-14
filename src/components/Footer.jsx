import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Living Lightly</h4>
            <p>Making sustainable living accessible to everyone, one step at a time.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#tips">Tips</a></li>
              <li><a href="#newsletter">Newsletter</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#guides">Guides</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#facebook" title="Facebook">f</a>
              <a href="#twitter" title="Twitter">𝕏</a>
              <a href="#instagram" title="Instagram">📷</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Living Lightly. All rights reserved. | Made with 🌱 for a sustainable future.</p>
        </div>
      </div>
    </footer>
  )
}

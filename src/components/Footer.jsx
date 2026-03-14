import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img src="/logo.png" alt="House of Miku & Minnie" className="footer__logo" />
          <p className="footer__tagline">Graphic tees & custom prints for the dreamers. 👕✨</p>
          <div className="footer__socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer__social-btn">📸 Instagram</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="footer__social-btn">📌 Pinterest</a>
          </div>
        </div>

        <nav className="footer__nav">
          <p className="footer__nav-title">Navigate</p>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/products">Shop</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="footer__contact">
          <p className="footer__nav-title">Shop</p>
          <Link to="/products">Men's Tees</Link>
          <Link to="/products">Women's Tees</Link>
          <Link to="/products">Custom Prints</Link>
          <Link to="/contact">Bulk Orders</Link>
        </div>

        <div className="footer__info">
          <p className="footer__nav-title">Contact</p>
          <a href="mailto:thehouseofmikuandminnie@gmail.com">thehouseofmikuandminnie@gmail.com</a>
          <p>Ahmedabad, India</p>
          <p>Mon–Sat, 10am–7pm IST</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} The House of Miku &amp; Minnie. All rights reserved. Made with 💜 in India.</p>
      </div>
    </footer>
  )
}

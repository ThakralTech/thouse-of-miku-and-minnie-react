import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
        <img src="/logo.png" alt="House of Miku & Minnie" className="navbar__logo-img" />
      </Link>

      <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}>
        <div className="navbar__nav-logo-mobile">
          <img src="/logo.png" alt="House of Miku & Minnie" />
        </div>
        <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
        <NavLink to="/products" onClick={() => setMenuOpen(false)}>Shop</NavLink>
        <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        <Link to="/products" className="navbar__nav-cta" onClick={() => setMenuOpen(false)}>Custom Order ✦</Link>
      </nav>

      <button
        className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </header>
  )
}

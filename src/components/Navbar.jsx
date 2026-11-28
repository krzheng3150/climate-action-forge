import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  function handleNavClick() {
    setOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={handleNavClick}>
          <img src="/logo.png" alt="Climate Action Forge logo" />
          Climate Action Forge
        </Link>
        <ul className="nav-links">
          <li><a href="/#apps">Apps</a></li>
          <li><a href="/#consultancy">Consultancy</a></li>
          <li><a href="/#contact">Contact</a></li>
        </ul>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>
      <div className={`nav-mobile ${open ? 'open' : ''}`}>
        <a href="/#apps" onClick={handleNavClick}>Apps</a>
        <a href="/#consultancy" onClick={handleNavClick}>Consultancy</a>
        <a href="/#contact" onClick={handleNavClick}>Contact</a>
      </div>
    </nav>
  )
}

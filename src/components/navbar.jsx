import { useEffect, useRef, useState } from 'react'
import './navbar.css'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Navbar() {
    const [isAboutOpen, setIsAboutOpen] = useState(false)

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const headerRef = useRef(null)
    const location = useLocation()

    const closeAboutDropdown = () => setIsAboutOpen(false)
    const closeMobileMenu = () => setIsMobileMenuOpen(false)

    // Close the mobile menu whenever the route changes
    useEffect(() => {
        setIsMobileMenuOpen(false)
    }, [location.pathname])

    // Close the mobile menu on Escape or a tap outside the header
    useEffect(() => {
        if (!isMobileMenuOpen) return

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setIsMobileMenuOpen(false)
        }
        const handlePointerDown = (event) => {
            if (headerRef.current && !headerRef.current.contains(event.target)) {
                setIsMobileMenuOpen(false)
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        document.addEventListener('pointerdown', handlePointerDown)
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.removeEventListener('pointerdown', handlePointerDown)
        }
    }, [isMobileMenuOpen])

    return (
    <header className="navbar-header" ref={headerRef}>
    <div className="nav-container">
      <Link className="nav-logo-link" to="/">
        <img className="nav-logo" src={logo} alt="Care2Elevate Logo" />
      </Link>
      <ul className="nav-links">
        <li
          className="nav-dropdown"
          onMouseEnter={() => setIsAboutOpen(true)}
          onMouseLeave={() => setIsAboutOpen(false)}
        >
          <span
            className="nav-dropdown-trigger"
            onClick={() => setIsAboutOpen((open) => !open)}
          >
            About Us
          </span>
          <ul className={`nav-dropdown-menu${isAboutOpen ? ' nav-dropdown-menu-open' : ''}`}>
            <li><Link to="/mission" onClick={closeAboutDropdown}>Mission</Link></li>
            <li><Link to="/goals" onClick={closeAboutDropdown}>Goals</Link></li>
            <li><Link to="/our-story" onClick={closeAboutDropdown}>Our Story</Link></li>
            <li><Link to="/who-we-are" onClick={closeAboutDropdown}>Who We Are</Link></li>
            <li><Link to="/volunteers" onClick={closeAboutDropdown}>Our Volunteers</Link></li>
          </ul>
        </li>
        <li><Link to="/new-beginning">Programs</Link></li>
        <li><Link to="/activities">Activities</Link></li>
        <li><Link to="/resources">Resources</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
        <li>
          <a
            className="nav-donate-btn"
            href="https://paypal.me/circleofsistars"
            target="_blank"
            rel="noopener noreferrer"
          >
            Donate Now
          </a>
        </li>
      </ul>
      <button
        type="button"
        className={`nav-hamburger${isMobileMenuOpen ? ' nav-hamburger-open' : ''}`}
        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-nav-menu"
        onClick={() => setIsMobileMenuOpen((open) => !open)}
      >
        <span className="nav-hamburger-bar" />
        <span className="nav-hamburger-bar" />
        <span className="nav-hamburger-bar" />
      </button>
    </div>
    <nav
      id="mobile-nav-menu"
      className={`nav-mobile-menu${isMobileMenuOpen ? ' nav-mobile-menu-open' : ''}`}
      aria-label="Mobile navigation"
    >
      <ul className="nav-mobile-links">
        <li>
          <Link className="nav-mobile-link" to="/new-beginning" onClick={closeMobileMenu}>
            Programs
          </Link>
        </li>
        <li>
          <a
            className="nav-donate-btn nav-mobile-donate"
            href="https://paypal.me/circleofsistars"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
          >
            Donate
          </a>
        </li>
      </ul>
    </nav>
    </header>
    );
}
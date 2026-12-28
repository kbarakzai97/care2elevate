import { useEffect, useRef, useState } from 'react'
import './navbar.css'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'

// Shared by the desktop and mobile menus so both always list the same pages
const aboutLinks = [
    { to: '/our-story', label: 'Our Story' },
    { to: '/mission', label: 'Mission & Goals' },
    { to: '/our-people', label: 'Our People' },
]

const mainLinks = [
    { to: '/new-beginning', label: 'Programs' },
    { to: '/activities', label: 'Activities' },
    { to: '/resources', label: 'Resources' },
    { to: '/contact', label: 'Contact Us' },
]

export default function Navbar() {
    const [isAboutOpen, setIsAboutOpen] = useState(false)

    // The mobile menu remembers the page it was opened on, so it reads as closed
    // as soon as the route changes, with no effect needed to reset it
    const [mobileMenuPath, setMobileMenuPath] = useState(null)
    const headerRef = useRef(null)
    const location = useLocation()
    // Forget the remembered page once the route moves on, so returning to it
    // (e.g. with the browser's Forward button) doesn't reopen the menu.
    // Adjusting state during render is React's recommended alternative to an effect here.
    if (mobileMenuPath !== null && mobileMenuPath !== location.pathname) {
        setMobileMenuPath(null)
    }
    const isMobileMenuOpen = mobileMenuPath === location.pathname

    const aboutTriggerRef = useRef(null)
    const closeAboutDropdown = () => setIsAboutOpen(false)

    // Keyboard support for the About Us dropdown: Escape closes it and returns focus to the button
    const handleAboutKeyDown = (event) => {
        if (event.key === 'Escape' && isAboutOpen) {
            setIsAboutOpen(false)
            aboutTriggerRef.current?.focus()
        }
    }
    // Close it once focus moves outside the dropdown (e.g. tabbing past the last link)
    const handleAboutBlur = (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsAboutOpen(false)
    }
    const closeMobileMenu = () => setMobileMenuPath(null)
    const toggleMobileMenu = () => setMobileMenuPath(isMobileMenuOpen ? null : location.pathname)

    // Close the mobile menu on Escape or a tap outside the header
    useEffect(() => {
        if (!isMobileMenuOpen) return

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setMobileMenuPath(null)
        }
        const handlePointerDown = (event) => {
            if (headerRef.current && !headerRef.current.contains(event.target)) {
                setMobileMenuPath(null)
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
      <nav className="nav-main" aria-label="Main">
      <ul className="nav-links">
        <li
          className="nav-dropdown"
          onMouseEnter={() => setIsAboutOpen(true)}
          onMouseLeave={() => setIsAboutOpen(false)}
          onKeyDown={handleAboutKeyDown}
          onBlur={handleAboutBlur}
        >
          <button
            type="button"
            ref={aboutTriggerRef}
            className="nav-dropdown-trigger"
            aria-expanded={isAboutOpen}
            aria-controls="about-us-menu"
            onClick={() => setIsAboutOpen((open) => !open)}
          >
            About Us
          </button>
          <ul id="about-us-menu" className={`nav-dropdown-menu${isAboutOpen ? ' nav-dropdown-menu-open' : ''}`}>
            {aboutLinks.map((link) => (
              <li key={link.to}><Link to={link.to} onClick={closeAboutDropdown}>{link.label}</Link></li>
            ))}
          </ul>
        </li>
        {mainLinks.map((link) => (
          <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
        ))}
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
      </nav>
      <button
        type="button"
        className={`nav-hamburger${isMobileMenuOpen ? ' nav-hamburger-open' : ''}`}
        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-nav-menu"
        onClick={toggleMobileMenu}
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
        <li className="nav-mobile-group">
          <span className="nav-mobile-group-label">About Us</span>
          <ul className="nav-mobile-sublinks">
            {aboutLinks.map((link) => (
              <li key={link.to}>
                <Link className="nav-mobile-link nav-mobile-sublink" to={link.to} onClick={closeMobileMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </li>
        {mainLinks.map((link) => (
          <li key={link.to}>
            <Link className="nav-mobile-link" to={link.to} onClick={closeMobileMenu}>
              {link.label}
            </Link>
          </li>
        ))}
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
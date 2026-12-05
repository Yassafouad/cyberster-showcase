import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useSite } from '../state/SiteContext'

const LINKS = [
  { href: '#design', label: 'Design' },
  { href: '#performance', label: 'Performance' },
  { href: '#colours', label: 'Colours' },
  { href: '#interior', label: 'Interior' },
  { href: '#models', label: 'Models' },
]

export function SiteHeader() {
  const { openBooking, openSpecs } = useSite()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className={`site-header${scrolled || menuOpen ? ' is-solid' : ''}${menuOpen ? ' is-menu' : ''}`}>
      <div className="site-header-inner">
        <a className="wordmark" href="#top" aria-label="Cyberster — back to top">
          CYBERSTER
        </a>

        <nav className="site-nav" aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <button type="button" className="nav-link-btn" onClick={openSpecs}>
            Specifications
          </button>
        </nav>

        <button type="button" className="btn btn-light btn-sm header-cta" onClick={openBooking}>
          Book a test drive
        </button>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              openSpecs()
            }}
          >
            Specifications
          </button>
          <button
            type="button"
            className="btn btn-light"
            onClick={() => {
              setMenuOpen(false)
              openBooking()
            }}
          >
            Book a test drive
          </button>
        </nav>
      )}
    </header>
  )
}

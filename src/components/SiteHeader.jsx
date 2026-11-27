import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navigation = [
  { label: 'Our cakes', href: '/#cakes' },
  { label: 'Our story', href: '/#story' },
  { label: 'The journal', href: '/#inspiration' },
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const sectionId = location.hash.slice(1)
    if (location.pathname === '/' && sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.hash, location.pathname])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/" aria-label="Sweet Crumbs home" onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">s</span>
          <span className="brand__name">sweet crumbs</span>
          <span className="brand__descriptor">BAKERY & CELEBRATIONS</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          className={`primary-navigation${menuOpen ? ' primary-navigation--open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link key={item.href} to={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <Link className="button button--small button--dark nav-cta" to="/#celebrations" onClick={closeMenu}>
            Let&apos;s celebrate
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader

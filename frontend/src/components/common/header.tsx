import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../../assets/images/logo2.PNG'
import cv from '../../assets/cv/TRINH-MINH-KHANH.pdf'
import AccountApi from '../../services/ClientServer'

const NAV = [
  { href: '#Hero', label: 'Trang Chủ' },
  { href: '#about', label: 'Giới Thiệu' },
  { href: '#Skills', label: 'Kỹ Năng' },
  { href: '#Project', label: 'Dự Án' },
  { href: '#contact', label: 'Liên Hệ' },
]

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const Header = () => {
  const user = AccountApi.getCurrentUserFromStorage()
  const isAdmin = AccountApi.isAdmin()
  const [adminMenu, setAdminMenu] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#Hero')
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    import('../../assets/js/project.js')
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Đóng admin menu khi click ngoài */
  useEffect(() => {
    if (!adminMenu) return
    const h = (e: MouseEvent) => { if (headerRef.current && !headerRef.current.contains(e.target as Node)) setAdminMenu(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [adminMenu])

  const close = () => { setMobileOpen(false); setAdminMenu(false) }

  const handleNav = (href: string) => { setActiveSection(href); close() }

  const handleLogout = () => { AccountApi.logout(); window.location.reload() }

  return (
    <header ref={headerRef} style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      transition: 'background .35s,backdrop-filter .35s,box-shadow .35s',
      background: scrolled ? 'rgba(6,10,22,0.88)' : 'transparent',
      backdropFilter: scrolled ? 'blur(18px)' : 'none',
      boxShadow: scrolled ? '0 1px 0 rgba(34,211,238,.1)' : 'none',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>

        {/* Logo */}
        <a href="#Hero" onClick={() => handleNav('#Hero')} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
          <img src={logo} alt="logo" style={{ height: 48, width: 'auto' }} />
        </a>

        {/* Nav desktop */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }} aria-label="Điều hướng chính">
          <ul style={{ display: 'flex', listStyle: 'none', margin: 0, padding: 0, gap: 2, alignItems: 'center' }}
            className="desktop-nav">
            {NAV.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={() => handleNav(href)}
                  style={{
                    display: 'block', padding: '6px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500,
                    textDecoration: 'none', transition: 'color .2s,background .2s',
                    color: activeSection === href ? '#22d3ee' : '#cbd5e1',
                    background: activeSection === href ? 'rgba(34,211,238,.08)' : 'transparent',
                    position: 'relative',
                  }}>
                  {label}
                  {activeSection === href && (
                    <span style={{ position: 'absolute', bottom: 1, left: '50%', transform: 'translateX(-50%)', width: 18, height: 2, borderRadius: 2, background: '#22d3ee' }} />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Tải CV */}
          <a href={cv} download
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', borderRadius: 50, fontSize: 13, fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(34,211,238,.4)', color: '#22d3ee', transition: 'all .2s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(34,211,238,.1)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 14px rgba(34,211,238,.25)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            Tải CV
          </a>

          {/* User */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setAdminMenu(v => !v)} title="Tài khoản"
                style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(148,163,184,.25)', background: 'rgba(17,26,51,.6)', color: '#8a94ad', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#22d3ee'; (e.currentTarget as HTMLElement).style.color = '#22d3ee' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148,163,184,.25)'; (e.currentTarget as HTMLElement).style.color = '#8a94ad' }}>
                <UserIcon />
              </button>
              <AnimatePresence>
                {adminMenu && (
                  <motion.div initial={{ opacity: 0, y: -8, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .95 }} transition={{ duration: 0.18 }}
                    style={{ position: 'absolute', top: 'calc(100% + 10px)', right: 0, minWidth: 160, background: 'rgba(15,23,42,.95)', border: '1px solid rgba(148,163,184,.15)', borderRadius: 12, padding: '6px 0', backdropFilter: 'blur(20px)', boxShadow: '0 12px 36px rgba(0,0,0,.5)', zIndex: 999 }}>
                    {isAdmin && (
                      <Link to="/admin" onClick={close}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', color: '#e7ecf7', textDecoration: 'none', fontSize: 14, transition: 'background .15s' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(34,211,238,.07)' }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                        Trang Admin
                      </Link>
                    )}
                    <button onClick={handleLogout}
                      style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '10px 16px', color: '#f87171', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, textAlign: 'left', transition: 'background .15s' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(248,113,113,.07)' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                      Đăng xuất
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link to="/login" title="Đăng nhập"
              style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(148,163,184,.25)', background: 'rgba(17,26,51,.6)', color: '#8a94ad', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'all .2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#22d3ee'; (e.currentTarget as HTMLElement).style.color = '#22d3ee' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148,163,184,.25)'; (e.currentTarget as HTMLElement).style.color = '#8a94ad' }}>
              <UserIcon />
            </Link>
          )}

          {/* Hamburger */}
          <button className="hamburger-btn" onClick={() => setMobileOpen(v => !v)} title="Menu"
            style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid rgba(148,163,184,.2)', background: 'rgba(17,26,51,.6)', color: '#cbd5e1', cursor: 'pointer', display: 'none', alignItems: 'center', justifyContent: 'center', transition: 'all .2s', flexDirection: 'column', gap: 5, padding: 0 }}>
            <span style={{ display: 'block', width: 16, height: 2, borderRadius: 2, background: 'currentColor', transition: 'transform .3s,opacity .3s', transform: mobileOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <span style={{ display: 'block', width: 16, height: 2, borderRadius: 2, background: 'currentColor', transition: 'opacity .3s', opacity: mobileOpen ? 0 : 1 }} />
            <span style={{ display: 'block', width: 16, height: 2, borderRadius: 2, background: 'currentColor', transition: 'transform .3s,opacity .3s', transform: mobileOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.28, ease: 'easeInOut' }}
            style={{ overflow: 'hidden', background: 'rgba(6,10,22,.96)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(148,163,184,.1)' }}>
            <div style={{ padding: '16px 5% 20px' }}>
              {NAV.map(({ href, label }) => (
                <a key={href} href={href} onClick={() => handleNav(href)}
                  style={{ display: 'block', padding: '12px 0', color: activeSection === href ? '#22d3ee' : '#cbd5e1', textDecoration: 'none', fontSize: 15, fontWeight: 500, borderBottom: '1px solid rgba(148,163,184,.08)', transition: 'color .15s' }}>
                  {label}
                </a>
              ))}
              <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href={cv} download onClick={close}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 18px', borderRadius: 50, border: '1px solid rgba(34,211,238,.4)', color: '#22d3ee', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  Tải CV
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hamburger-btn { display: none !important; }
        }
      `}</style>
    </header>
  )
}

export default Header

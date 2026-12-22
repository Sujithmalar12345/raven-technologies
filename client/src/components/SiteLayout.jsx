import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
export default function SiteLayout() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('raven-theme') === 'dark');
  const menuButtonRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('raven-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    if (!open) return undefined;

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <div className={dark ? 'app dark' : 'app light'}>
      <header className="site-header">
        <Link to="/" className="brand">
          <span className="brand-mark">R</span>
          <span>RAVEN<span className="brand-light"> TECHNOLOGIES</span></span>
        </Link>
        <button
          className="icon-btn theme-btn"
          type="button"
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={dark}
          onClick={() => setDark((current) => !current)}
        >
          {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
        <button
          ref={menuButtonRef}
          className="icon-btn menu-btn"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/projects" onClick={() => setOpen(false)}>Projects</NavLink>
          <NavLink to="/services" onClick={() => setOpen(false)}>Services</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
          <NavLink to="/contact" className="nav-cta" onClick={() => setOpen(false)}>
            Start a project <ArrowUpRight size={16} aria-hidden="true" />
          </NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div>
          <Link to="/" className="brand">
            <span className="brand-mark">R</span>
            <span>RAVEN TECHNOLOGIES</span>
          </Link>
          <p>Empowering Businesses Through Technology.</p>
        </div>
        <div className="footer-links">
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin/login">Admin</Link>
        </div>
        <small>© {new Date().getFullYear()} Raven Technologies. All rights reserved.</small>
      </footer>
    </div>
  );
}

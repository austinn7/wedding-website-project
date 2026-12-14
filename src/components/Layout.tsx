import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { wedding } from '../siteConfig';

const nav = [
  { to: '/our-story', label: 'Our Story' },
  { to: '/details', label: 'Details' },
  { to: '/travel', label: 'Travel' },
  { to: '/registry', label: 'Registry' },
  { to: '/faq', label: 'FAQ' },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={pathname === '/' ? 'app home-route' : 'app interior-route'}>
      <header className="site-header">
        <NavLink className="brand" to="/" aria-label="Wedding home">{wedding.initials}</NavLink>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(open => !open)}>
          <span className="menu-icon" aria-hidden="true">{menuOpen ? '×' : '☰'}</span><span>Menu</span>
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} id="primary-nav" aria-label="Main navigation">
          {nav.map(link => <NavLink key={link.to} to={link.to} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>{link.label}</NavLink>)}
          <NavLink className="nav-rsvp" to="/rsvp">RSVP</NavLink>
        </nav>
      </header>
      <Outlet />
      <footer className="footer">
        <NavLink to="/">{wedding.partnerOne} &amp; {wedding.partnerTwo}</NavLink>
        <span>{wedding.dateDisplay}</span>
        <span>MADE WITH LOVE</span>
      </footer>
    </div>
  );
}

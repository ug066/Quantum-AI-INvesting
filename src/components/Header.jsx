import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import { IconMenu, IconClose } from './Icons.jsx';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/ai-trading/', label: 'AI Trading' },
  { to: '/features/', label: 'Features' },
  { to: '/how-it-works/', label: 'How It Works' },
  { to: '/quantum-ai-investing-review-australia/', label: 'Quantum AI Investing Review' },
  { to: '/faq/', label: 'FAQ' }
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Logo onLight />
        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-right">
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <IconClose width={18} height={18} /> : <IconMenu width={18} height={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav open" aria-label="Mobile navigation">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/register/" className="btn" onClick={() => setOpen(false)}>
            Get Started
          </Link>
        </nav>
      )}
    </header>
  );
}

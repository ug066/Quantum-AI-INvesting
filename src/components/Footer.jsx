import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

const explore = [
  { to: '/', label: 'Home' },
  { to: '/ai-trading/', label: 'AI Trading' },
  { to: '/features/', label: 'Features' },
  { to: '/how-it-works/', label: 'How It Works' },
  { to: '/quantum-ai-investing-review-australia/', label: 'Quantum AI Investing Review' },
  { to: '/faq/', label: 'FAQ' }
];

const legal = [
  { to: '/privacy-policy/', label: 'Privacy Policy' },
  { to: '/terms-and-conditions/', label: 'Terms And Conditions' },
  { to: '/risk-disclaimer/', label: 'Risk Disclaimer' },
  { to: '/contact/', label: 'Contact' }
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo height={48} />
            <p>
              Quantum AI investing research tools built for Australian investors. Clear
              information, honest risk guidance, and decisions that always stay with you.
            </p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {explore.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              {legal.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="footer-risk">
          <strong>Risk Disclosure:</strong> Trading and investing carry risk. You could lose some
          or all of the money you invest. Past performance does not guarantee future results.
          Nothing on this website is financial advice. Always consider your own situation carefully
          and seek professional advice if you need it.
        </p>

        <div className="line-divider" />

        <div className="footer-bottom">
          <span>© 2026 Quantum AI Investing. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

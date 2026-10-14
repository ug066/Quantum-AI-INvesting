import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconCheck, IconChevronDown, IconArrowRight } from './Icons.jsx';

export function Container({ children, className = '' }) {
  return <div className={`container ${className}`}>{children}</div>;
}

export function SectionHead({ eyebrow, title, lead, align = 'center' }) {
  return (
    <div className={`section-head ${align === 'left' ? 'left' : ''}`}>
      {eyebrow && <span className="sub-heading">{eyebrow}</span>}
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function BtnLink({ to, children, variant = 'primary', size = '', icon = false, block = false }) {
  return (
    <Link to={to} className={`btn btn-${variant} ${size ? `btn-${size}` : ''} ${block ? 'btn-block' : ''}`}>
      {children}
      {icon && <IconArrowRight width={18} height={18} />}
    </Link>
  );
}

export function FeatureCard({ icon, title, children }) {
  return (
    <div className="feature-card">
      <div className="icon-badge">{icon}</div>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export function BigFeatureCard({ icon, title, bullets, children }) {
  return (
    <div className="feature-card big-card">
      <div className="icon-badge">{icon}</div>
      <h3>{title}</h3>
      <p>{children}</p>
      <ul className="bullet-list">
        {bullets.map((b) => (
          <li key={b}>
            <IconCheck />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GlassCard({ title, children }) {
  return (
    <div className="glass-card">
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  );
}

export function TeamsItem({ icon, children }) {
  return (
    <div className="teams-item">
      <span className="teams-item-icon">{icon}</span>
      <p>{children}</p>
    </div>
  );
}

export function Steps({ items }) {
  return (
    <div className="steps">
      {items.map((item, i) => (
        <div className="step" key={item.title}>
          <div className="num invert">{String(i + 1).padStart(2, '0')}</div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export function Stages({ items }) {
  return (
    <div className="stages">
      {items.map((item, i) => (
        <div className="stage" key={item.title}>
          <div className="num invert">{String(i + 1).padStart(2, '0')}</div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PlatformBlocks({ items }) {
  return (
    <div className="platform-blocks">
      {items.map((item, i) => (
        <div className="platform-block" key={item.title}>
          <div className="num invert">{String(i + 1).padStart(2, '0')}</div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export function TabBlock({ tabs }) {
  const [active, setActive] = useState(0);
  const current = tabs[active];
  return (
    <div>
      <div className="tab-row">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            className={`tab-btn ${active === i ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="tab-num">{String(i + 1).padStart(2, '0')}</span>
            {t.label}
          </button>
        ))}
      </div>
      <div className="tab-content">
        <h2>{current.heading}</h2>
        <p className="text-large">{current.text}</p>
      </div>
    </div>
  );
}

export function CtaBand({ title, lead, primary, secondary }) {
  return (
    <div className="cta-band">
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
      <div className="btn-row">
        <BtnLink to={primary.href} size="lg" icon>
          {primary.label}
        </BtnLink>
        {secondary && (
          <BtnLink to={secondary.href} variant="ghost" size="lg">
            {secondary.label}
          </BtnLink>
        )}
      </div>
    </div>
  );
}

export function FaqList({ items }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div className={`faq-item ${open === i ? 'open' : ''}`} key={item.q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            {item.q}
            <IconChevronDown />
          </button>
          {open === i && (
            <div className="faq-answer">
              <p>{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function Checklist({ items }) {
  return (
    <ul className="checklist">
      {items.map((item) => (
        <li key={item}>
          <IconCheck />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PageHero({ eyebrow, title, lead }) {
  return (
    <section className="page-hero">
      <Container>
        {eyebrow && <span className="sub-heading">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </Container>
    </section>
  );
}

export function RiskNote({ children }) {
  return (
    <p className="risk-note">
      <strong>Please note:</strong> {children}
    </p>
  );
}

import Seo from '../components/Seo.jsx';
import { Container, Checklist, RiskNote } from '../components/Ui.jsx';
import RegisterForm from '../components/RegisterForm.jsx';
import { IconTrendUp, IconShield } from '../components/Icons.jsx';

export default function Register() {
  return (
    <>
      <Seo
        title="Get Started | Quantum AI Investing Australia"
        description="Create your free Quantum AI Investing account and start exploring quantum AI investing tools built for Australians. Sign up in under a minute."
      />
      <section className="section">
        <Container>
          <div className="reg-layout">
            <div>
              <span className="sub-heading">Get Started</span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}>Create Your Free Account</h1>
              <p className="lead mt-20">
                Sign up in under a minute and start exploring quantum AI investing tools built for
                Australian investors.
              </p>

              <Checklist
                items={[
                  'Free access to research and analysis tools',
                  'Plain language market insights',
                  'No credit card needed to get started',
                  'Risk information included at every step'
                ]}
              />

              <div className="card-grid cols-2 mt-40">
                <div className="feature-card">
                  <div className="icon-badge">
                    <IconTrendUp />
                  </div>
                  <h3>Made For Australia</h3>
                  <p>
                    Tools built around the Australian share market, local and global stocks, and
                    plain Australian English.
                  </p>
                </div>
                <div className="feature-card">
                  <div className="icon-badge">
                    <IconShield />
                  </div>
                  <h3>Your Call, Always</h3>
                  <p>
                    The platform gives you research and analysis. Every investing decision stays
                    with you, where it belongs.
                  </p>
                </div>
              </div>

              <RiskNote>
                Trading and investing carry risk. You could lose some or all of the money you
                invest. Quantum AI Investing provides research tools only, not financial advice.
                Past performance does not guarantee future results.
              </RiskNote>
            </div>
            <div>
              <RegisterForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

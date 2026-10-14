import Seo from '../components/Seo.jsx';
import { Container } from '../components/Ui.jsx';
import RegisterForm from '../components/RegisterForm.jsx';
import { IconMail, IconClock, IconMapPin } from '../components/Icons.jsx';

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us | Quantum AI Investing Australia"
        description="Questions about Quantum AI Investing? Get in touch with our Australian team and we will help you find your way around quantum AI investing."
      />
      <section className="section">
        <Container>
          <div className="reg-layout">
            <div>
              <span className="sub-heading">Contact Us</span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}>Talk To Our Team</h1>
              <p className="lead mt-20">
                Questions about the platform, your research, or how to get started? Send your
                details and our Australian team will be in touch.
              </p>

              <div className="card-grid mt-40" style={{ gridTemplateColumns: '1fr' }}>
                <div className="feature-card">
                  <div className="icon-badge">
                    <IconMail />
                  </div>
                  <h3>Email Us</h3>
                  <p>support@quantumaiinvesting.com.au</p>
                </div>
                <div className="feature-card">
                  <div className="icon-badge">
                    <IconClock />
                  </div>
                  <h3>Our Hours</h3>
                  <p>Monday to Friday, 9am to 5pm AEST. We reply within one business day.</p>
                </div>
                <div className="feature-card">
                  <div className="icon-badge">
                    <IconMapPin />
                  </div>
                  <h3>Where We Are</h3>
                  <p>Sydney, Australia. We support investors in every state and territory.</p>
                </div>
              </div>
            </div>
            <div>
              <RegisterForm
                title="Send Us Your Details"
                subtitle="Fill in the form and our team will contact you to answer your questions about Quantum AI Investing."
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

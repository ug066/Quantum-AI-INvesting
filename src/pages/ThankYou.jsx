import Seo from '../components/Seo.jsx';
import { Container, Steps, BtnLink } from '../components/Ui.jsx';
import { IconCheck } from '../components/Icons.jsx';

const nextSteps = [
  { title: 'We Review Your Details', text: 'Our team checks your registration and gets everything ready for you.' },
  { title: 'A Team Member Contacts You', text: 'You will hear from us shortly to help you get started with the platform.' },
  { title: 'You Explore The Platform', text: 'Take your time with the market overview, patterns and insights.' },
  { title: 'You Make Your Own Decisions', text: 'Research at your own pace, consider the risks, and make the calls that suit you.' }
];

export default function ThankYou() {
  return (
    <>
      <Seo
        title="Thank You | Quantum AI Investing"
        description="Thank you for signing up with Quantum AI Investing. Our team will contact you shortly to help you get started with quantum AI investing."
      />
      <section className="section">
        <Container>
          <div className="center" style={{ maxWidth: 760, margin: '0 auto' }}>
            <div className="thank-icon">
              <IconCheck />
            </div>
            <h1>Thank You For Signing Up</h1>
            <p className="lead mt-10">
              Your details are with our team. A member of our team will contact you shortly to help
              you get started with Quantum AI Investing.
            </p>
          </div>

          <div className="mt-60" style={{ maxWidth: 880, margin: '0 auto' }}>
            <Steps items={nextSteps} />
          </div>

          <div className="center mt-60">
            <BtnLink to="/" size="lg" icon>
              Back To Home
            </BtnLink>
          </div>
        </Container>
      </section>
    </>
  );
}

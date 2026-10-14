import Seo from '../components/Seo.jsx';
import { Container, PageHero } from '../components/Ui.jsx';

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy | Quantum AI Investing"
        description="Read the Quantum AI Investing privacy policy. What we collect, how we use your information, and the rights you hold under Australian privacy law."
      />
      <PageHero eyebrow="Legal" title="Privacy Policy" lead="Last updated: October 2026" />

      <section className="section">
        <Container>
          <div className="legal-body">
            <div className="legal-block">
              <h2>Our Promise To You</h2>
              <p>
                Your privacy matters to us. This policy explains what information we collect, why we
                collect it, and how we protect it. It follows the Australian Privacy Principles set
                out in the Privacy Act 1988.
              </p>
            </div>

            <div className="legal-block">
              <h2>Information We Collect</h2>
              <p>When you sign up or contact us, we collect the details you provide, such as:</p>
              <ul>
                <li>Your first name and last name</li>
                <li>Your email address</li>
                <li>Your phone number</li>
                <li>Basic technical details like browser type and device</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>How We Use Your Information</h2>
              <p>We use your information to do the things you asked us to do:</p>
              <ul>
                <li>Set up your account and give you access to the platform</li>
                <li>Contact you about your registration and support requests</li>
                <li>Improve the tools and fix problems</li>
                <li>Meet our legal obligations</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>Cookies</h2>
              <p>
                Our website uses basic cookies to keep things running smoothly, like remembering
                your preferences. You can block cookies in your browser, but some parts of the site
                may not work as well without them.
              </p>
            </div>

            <div className="legal-block">
              <h2>Sharing Your Information</h2>
              <p>
                We do not sell your personal information. We only share it with service providers
                who help us run the platform, and only when they agree to protect it the same way we
                do.
              </p>
            </div>

            <div className="legal-block">
              <h2>Data Security</h2>
              <p>
                We take reasonable steps to keep your information safe from loss, misuse and
                unauthorised access. No online service can promise perfect security, but we work
                hard to get close.
              </p>
            </div>

            <div className="legal-block">
              <h2>Your Rights</h2>
              <p>
                You can ask to see the personal information we hold about you, ask us to correct it,
                or ask us to delete it. You can also opt out of marketing messages at any time. To
                make a request, contact us through the details on our contact page.
              </p>
            </div>

            <div className="legal-block">
              <h2>Changes To This Policy</h2>
              <p>
                We may update this policy from time to time. When we do, we will post the new
                version here with an updated date. Please check back occasionally.
              </p>
            </div>

            <div className="legal-block">
              <h2>Contact Us</h2>
              <p>
                Questions about your privacy? Contact us at support@quantumaiinvesting.com.au and we will
                get back to you within one business day.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

import Seo from '../components/Seo.jsx';
import { Container, PageHero } from '../components/Ui.jsx';

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms And Conditions | Quantum AI Investing"
        description="Read the Quantum AI Investing terms and conditions. What the platform does, your responsibilities, and the limits of our service."
      />
      <PageHero eyebrow="Legal" title="Terms And Conditions" lead="Last updated: October 2026" />

      <section className="section">
        <Container>
          <div className="legal-body">
            <div className="legal-block">
              <h2>Acceptance Of These Terms</h2>
              <p>
                By using the Quantum AI Investing website and platform, you agree to these terms. If you do
                not agree with any part of them, please do not use the service.
              </p>
            </div>

            <div className="legal-block">
              <h2>What We Do</h2>
              <p>
                Quantum AI Investing provides research and analysis tools for financial markets. We gather
                market information, flag possible patterns and trends, and present findings in plain
                language.
              </p>
            </div>

            <div className="legal-block">
              <h2>No Financial Advice</h2>
              <p>
                Nothing on this website or platform is financial advice. We do not know your
                personal situation, your goals, or what you can afford to risk. Any decision you
                make based on our tools is yours alone.
              </p>
            </div>

            <div className="legal-block">
              <h2>Your Responsibilities</h2>
              <p>When you use Quantum AI Investing, you agree to:</p>
              <ul>
                <li>Provide accurate and honest information when you sign up</li>
                <li>Keep your login details private</li>
                <li>Do your own research before making any financial decision</li>
                <li>Understand and accept the risks involved in trading and investing</li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>Risk Acknowledgement</h2>
              <p>
                Trading and investing carry significant risk. You could lose some or all of the
                money you invest. Past performance, whether shown by our tools or anyone else, does
                not guarantee future results.
              </p>
            </div>

            <div className="legal-block">
              <h2>Intellectual Property</h2>
              <p>
                The Quantum AI Investing name, logo, website content and platform belong to us. You may use
                them for your personal research, but you may not copy, sell or redistribute them
                without our written permission.
              </p>
            </div>

            <div className="legal-block">
              <h2>Limitation Of Liability</h2>
              <p>
                To the maximum extent permitted by law, Quantum AI Investing is not liable for any loss or
                damage arising from your use of the platform, including any investment losses. You
                use the tools at your own risk.
              </p>
            </div>

            <div className="legal-block">
              <h2>Changes To These Terms</h2>
              <p>
                We may update these terms from time to time. The updated version will always be
                posted on this page with a new date. Your continued use of the platform means you
                accept the changes.
              </p>
            </div>

            <div className="legal-block">
              <h2>Governing Law</h2>
              <p>
                These terms are governed by the laws of Australia. Any disputes will be handled by
                the courts of Australia.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

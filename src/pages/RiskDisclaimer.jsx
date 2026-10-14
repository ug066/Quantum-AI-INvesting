import Seo from '../components/Seo.jsx';
import { Container, PageHero } from '../components/Ui.jsx';

export default function RiskDisclaimer() {
  return (
    <>
      <Seo
        title="Risk Disclaimer | Quantum AI Investing"
        description="Read the Quantum AI Investing risk disclaimer. Trading and investing carry risk. Understand the risks before you make any financial decision."
      />
      <PageHero eyebrow="Legal" title="Risk Disclaimer" lead="Please read this carefully before using Quantum AI Investing." />

      <section className="section">
        <Container>
          <div className="legal-body">
            <div className="legal-block">
              <h2>Trading And Investing Carry Risk</h2>
              <p>
                Trading and investing in financial markets involves significant risk. You could lose
                some or all of the money you invest. Losses can happen quickly, and no amount of
                research or analysis removes that risk completely.
              </p>
            </div>

            <div className="legal-block">
              <h2>No Guarantees</h2>
              <p>
                Quantum AI Investing does not guarantee profits, returns, or any particular outcome. Past
                performance, whether shown by our tools or anyone else, does not guarantee future
                results. Be careful around any platform that promises otherwise.
              </p>
            </div>

            <div className="legal-block">
              <h2>Not Financial Advice</h2>
              <p>
                Nothing on this website or platform is financial advice. We do not know your
                personal situation, your goals, or what you can afford to risk. Our tools provide
                information and analysis only. Any decision you make is yours alone.
              </p>
            </div>

            <div className="legal-block">
              <h2>Information Only</h2>
              <p>
                The market information shown on the platform comes from available sources and may be
                delayed, incomplete, or incorrect. You should verify important information yourself
                before acting on it.
              </p>
            </div>

            <div className="legal-block">
              <h2>Your Responsibility</h2>
              <p>
                You are responsible for your own financial decisions. Only invest money you can
                afford to lose, understand what you are investing in, and never let a tool, a trend,
                or a tip push you into a decision you do not understand.
              </p>
            </div>

            <div className="legal-block">
              <h2>Seek Professional Advice</h2>
              <p>
                If you are unsure about any financial decision, speak to a licensed financial
                adviser in Australia. They can look at your personal situation and help you make
                choices that fit your goals.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

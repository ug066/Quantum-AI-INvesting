import Seo from '../components/Seo.jsx';
import { Container, SectionHead, PageHero, FeatureCard, CtaBand, Checklist, RiskNote } from '../components/Ui.jsx';
import { IconGrid, IconTrendUp, IconSearch, IconShield, IconFileText, IconChart } from '../components/Icons.jsx';
import { QuantumOrbit } from '../components/Visuals.jsx';

const helpCards = [
  { icon: <IconGrid />, title: 'Pattern Recognition', text: 'Scan price data for repeating shapes and structures that may point to a possible market setup.' },
  { icon: <IconTrendUp />, title: 'Trend Analysis', text: 'Follow the general direction of a market with clear signals that are easy to read.' },
  { icon: <IconSearch />, title: 'Market Screening', text: 'Filter markets and stocks quickly so you spend time on the opportunities that interest you.' },
  { icon: <IconShield />, title: 'Risk Flags', text: 'See possible risk factors before you act, so nothing catches you out.' },
  { icon: <IconFileText />, title: 'Plain Language Reports', text: 'Get summaries written for humans, not spreadsheets.' },
  { icon: <IconChart />, title: 'Organised Research', text: 'Keep everything you look at in one tidy workspace instead of twenty tabs.' }
];

export default function AiTrading() {
  return (
    <>
      <Seo
        title="Quantum AI Trading In Australia | Quantum AI Investing"
        description="Explore Quantum AI Investing, a quantum AI trading platform for Australians. Learn what these tools can help you with, and where their limits are."
      />
      <PageHero
        eyebrow="Quantum AI Trading"
        title="Quantum AI Trading In Australia"
        lead="Quantum AI Investing is a quantum AI trading platform built for research first. Here is what these tools can help you with, and what they cannot do."
      />

      {/* what it is */}
      <section className="section">
        <Container>
          <div className="split">
            <div>
              <SectionHead eyebrow="The Basics" title="What Is Quantum AI Trading?" align="left" />
              <div className="text-block">
                <p>
                  Quantum AI trading means using smart software to help you research and analyse
                  markets. The tools process large amounts of market data quickly, spot repeating
                  patterns, and present the findings in plain language.
                </p>
                <p>
                  A quantum AI trading platform like Quantum AI Investing is built around that idea.
                  The software does the heavy lifting with data, and you keep every decision in
                  your own hands.
                </p>
                <p>
                  For Australian investors, that means less time digging through spreadsheets and
                  more time understanding what the market is actually doing. A quantum AI investment
                  makes sense when it saves you time and keeps you honest about risk.
                </p>
              </div>
            </div>
            <div className="split-visual">
              <QuantumOrbit />
            </div>
          </div>
        </Container>
      </section>

      {/* what they help with */}
      <section className="section">
        <Container>
          <SectionHead
            eyebrow="What They Help With"
            title="What These Tools Can Help You Do"
            lead="Six everyday research tasks where quantum AI trading tools make a real difference."
          />
          <div className="card-grid cols-3">
            {helpCards.map((c) => (
              <FeatureCard key={c.title} icon={c.icon} title={c.title}>
                {c.text}
              </FeatureCard>
            ))}
          </div>
        </Container>
      </section>

      {/* honest limits */}
      <section className="section">
        <Container>
          <div className="split">
            <div>
              <SectionHead eyebrow="The Honest Part" title="What These Tools Cannot Do" align="left" />
              <p className="text-large">
                Good tools support your judgement. They do not replace it. Here is what no research
                tool can promise you.
              </p>
            </div>
            <div>
              <Checklist
                items={[
                  'Predict the future with certainty',
                  'Remove risk from trading and investing',
                  'Guarantee any profit or outcome',
                  'Make decisions on your behalf'
                ]}
              />
              <p className="mt-20" style={{ color: 'var(--muted)', fontSize: 15 }}>
                Markets are unpredictable by nature. Any platform that tells you otherwise is worth
                walking away from. Quantum AI Investing is honest about what it is: a research tool,
                not a crystal ball.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* australian context */}
      <section className="section">
        <Container>
          <div className="split">
            <div>
              <SectionHead eyebrow="Local Context" title="Quantum AI Trading For Australians" align="left" />
              <div className="text-block">
                <p>
                  Australians trade in a unique environment. The ASX opens in Sydney time, our
                  reporting season runs through February and August, and local stocks behave
                  differently to markets overseas.
                </p>
                <p>
                  Quantum AI Investing is built with that context in mind. You can research local
                  favourites and global names side by side, with time zones, currency and language
                  that actually fit the way you work.
                </p>
                <p>
                  Whether you are in Perth checking the morning open or in Brisbane reviewing the
                  afternoon close, the tools are ready when you are.
                </p>
              </div>
            </div>
            <div className="split-visual">
              <QuantumOrbit />
            </div>
          </div>
        </Container>
      </section>

      {/* cta */}
      <section className="section">
        <Container>
          <CtaBand
            title="See Quantum AI Trading In Action"
            lead="Get started free and explore the research tools built for Australian investors."
            primary={{ label: 'Get Started', href: '/register/' }}
            secondary={{ label: 'See How It Works', href: '/how-it-works/' }}
          />
          <RiskNote>
            Trading and investing carry risk. You could lose some or all of the money you invest.
            Nothing on this page is financial advice, and no tool can guarantee results.
          </RiskNote>
        </Container>
      </section>
    </>
  );
}

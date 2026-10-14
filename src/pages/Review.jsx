import Seo from '../components/Seo.jsx';
import { Container, SectionHead, PageHero, CtaBand, FaqList } from '../components/Ui.jsx';
import { IconCheck, IconAlert } from '../components/Icons.jsx';

const pros = [
  'Plain language summaries that anyone can follow',
  'Australian share market focus with local context',
  'Honest risk information instead of hype',
  'Research tools only, no pushy sales pressure',
  'Works on phones, tablets and computers'
];

const cons = [
  'No tool can predict markets with certainty',
  'Research and analysis only, not financial advice',
  'Every decision stays with you, including the risky ones',
  'Past performance never guarantees future results'
];

const whoFor = [
  'Beginners who want plain language research they can actually follow',
  'Busy Australians who are short on time for market homework',
  'Experienced traders who want to speed up their analysis',
  'Anyone who prefers honest risk information over big promises'
];

const reviewFaqs = [
  {
    q: 'Is Quantum AI Investing Legit?',
    a: 'Quantum AI Investing provides informational tools for market research and analysis. It is not a broker, and it does not hold or trade your money on your behalf. As with any financial tool, do your own research and read the risk disclaimer before you start.'
  },
  {
    q: 'Does Quantum AI Investing Guarantee Results?',
    a: 'No, and you should be careful around any platform that does. Markets are unpredictable, and no tool can promise an outcome. Quantum AI Investing gives you information and analysis. The results, and the risk, always sit with you.'
  },
  {
    q: 'How Much Does Quantum AI Investing Cost?',
    a: 'Signing up is free. You can explore the research tools and see whether they suit you before committing to anything. Any costs are explained clearly before you pay a cent.'
  }
];

export default function Review() {
  return (
    <>
      <Seo
        title="Quantum AI Investing Review Australia (2026)"
        description="Our honest Quantum AI Investing review for 2026. What the platform does, its key features, things to consider, and who it suits best in Australia."
      />
      <PageHero
        eyebrow="Quantum AI Investing Review"
        title="Quantum AI Investing Review Australia"
        lead="An honest look at what Quantum AI Investing is, how it works, who it suits, and the things worth considering before you sign up."
      />

      <section className="section">
        <Container>
          <div className="legal-body">
            <SectionHead eyebrow="The Overview" title="What Is Quantum AI Investing?" align="left" />
            <div className="text-block">
              <p>
                Quantum AI Investing is a research platform that uses quantum inspired algorithms to
                help you understand financial markets. It gathers market data, flags possible
                patterns and trends, and explains the findings in plain English.
              </p>
              <p>
                It is built for Australian investors, with local share market context baked in. And
                it is honest about what it is not: it is not a broker, it does not trade for you,
                and it does not promise returns.
              </p>
            </div>

            <div className="section-head left mt-60 mb-30">
              <span className="sub-heading">Key Features</span>
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)' }}>Key Features At A Glance</h2>
            </div>
            <div className="card-grid cols-2">
              <div className="pros-item">
                <IconCheck />
                Pattern recognition across the markets you follow
              </div>
              <div className="pros-item">
                <IconCheck />
                Trend insights in plain language, not chart spaghetti
              </div>
              <div className="pros-item">
                <IconCheck />
                Risk flags that show possible downsides clearly
              </div>
              <div className="pros-item">
                <IconCheck />
                A research desk that keeps everything in one place
              </div>
            </div>

            <div className="section-head left mt-60 mb-30">
              <span className="sub-heading">The Good And The Honest</span>
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)' }}>What We Like</h2>
            </div>
            <div className="card-grid" style={{ gridTemplateColumns: '1fr' }}>
              {pros.map((p) => (
                <div className="pros-item" key={p}>
                  <IconCheck />
                  {p}
                </div>
              ))}
            </div>

            <div className="section-head left mt-60 mb-30">
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)' }}>Things To Consider</h2>
            </div>
            <div className="card-grid" style={{ gridTemplateColumns: '1fr' }}>
              {cons.map((c) => (
                <div className="cons-item" key={c}>
                  <IconAlert />
                  {c}
                </div>
              ))}
            </div>

            <div className="section-head left mt-60 mb-30">
              <span className="sub-heading">Fit</span>
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)' }}>Who Is Quantum AI Investing For?</h2>
            </div>
            <div className="card-grid" style={{ gridTemplateColumns: '1fr' }}>
              {whoFor.map((w) => (
                <div className="pros-item" key={w}>
                  <IconCheck />
                  {w}
                </div>
              ))}
            </div>

            <div className="section-head left mt-60 mb-30">
              <span className="sub-heading">The Verdict</span>
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)' }}>Our Verdict</h2>
            </div>
            <div className="text-block">
              <p>
                Quantum AI Investing does what it says: it makes market research clearer for
                Australian investors, and it stays honest about risk. If you want a platform that
                promises overnight riches, this is not it. If you want tools that respect your
                judgement and your time, it is worth a look.
              </p>
            </div>

            <div className="section-head left mt-60 mb-30">
              <span className="sub-heading">Common Questions</span>
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)' }}>Review Questions Answered</h2>
            </div>
            <FaqList items={reviewFaqs} />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <CtaBand
            title="Try Quantum AI Investing For Yourself"
            lead="The best review is your own. Sign up free and see whether the tools suit you."
            primary={{ label: 'Get Started', href: '/register/' }}
          />
        </Container>
      </section>
    </>
  );
}

import Seo from '../components/Seo.jsx';
import { Container, SectionHead, PageHero, Stages, Steps, CtaBand, Checklist } from '../components/Ui.jsx';
import { HeroDashboard } from '../components/Visuals.jsx';

const stages = [
  {
    title: 'Gather The Data',
    text: 'The platform collects market information from available sources and brings it together in one place. You pick the markets and stocks you care about, and the tools do the heavy lifting of pulling the data together.'
  },
  {
    title: 'Analyse The Patterns',
    text: 'Algorithms scan the data for repeating patterns, trends and possible setups. This step runs through far more information than a person realistically could, and it works the same way every single time.'
  },
  {
    title: 'Plain Language Insights',
    text: 'Findings are turned into clear summaries and signals that are easy to understand. No walls of jargon, no confusing dashboards. Just the information you need to make a considered decision.'
  },
  {
    title: 'Your Decision',
    text: 'You review the information, consider the risk, and make the call yourself. Quantum AI Investing never trades for you and never pushes you toward a decision. The final say is always yours.'
  }
];

const yourRole = [
  'You choose which markets and stocks to research',
  'You decide what is worth acting on and what to skip',
  'You stay in control of your money at all times',
  'You can stop using the tools any time you like'
];

const startSteps = [
  { title: 'Create Your Account', text: 'Sign up free with your name, email and phone number. It takes under a minute.' },
  { title: 'Set Your Preferences', text: 'Tell the platform which markets and stocks interest you most.' },
  { title: 'Explore The Overview', text: 'Get comfortable with the market overview and how the layout works.' },
  { title: 'Review Patterns And Insights', text: 'Read the plain language summaries and signals for the markets you follow.' },
  { title: 'Make Your Own Decisions', text: 'Combine what you have learned with your own goals and judgement.' }
];

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How It Works | Quantum AI Investing Australia"
        description="See how Quantum AI Investing works in four simple stages. Gather data, analyse patterns, read plain language insights, then make your own call."
      />
      <PageHero
        eyebrow="How It Works"
        title="How Quantum AI Investing Works"
        lead="Four simple stages, from raw market data to your own informed decision."
      />

      {/* stages */}
      <section className="section">
        <Container>
          <SectionHead
            eyebrow="The Four Stages"
            title="From Market Data To Your Decision"
            lead="Every session follows the same honest process. Here is what happens at each stage."
          />
          <div className="platform-grid">
            <div>
              <Stages items={stages} />
            </div>
            <div className="platform-visual">
              <HeroDashboard />
            </div>
          </div>
        </Container>
      </section>

      {/* your role */}
      <section className="section">
        <Container>
          <div className="split">
            <div>
              <SectionHead eyebrow="Your Role" title="Where You Fit In" align="left" />
              <div className="text-block">
                <p>
                  The tools do the heavy lifting with data. You bring the part no software can: your
                  own goals, your own situation, and your own judgement.
                </p>
                <p>
                  That split is deliberate. Research should support your decisions, never make them
                  for you.
                </p>
              </div>
              <Checklist items={yourRole} />
            </div>
            <div className="split-visual">
              <HeroDashboard />
            </div>
          </div>
        </Container>
      </section>

      {/* getting started */}
      <section className="section">
        <Container>
          <SectionHead
            eyebrow="Getting Started"
            title="Your First Five Minutes"
            lead="From sign up to your first research session, here is exactly what to expect."
          />
          <Steps items={startSteps} />
        </Container>
      </section>

      {/* cta */}
      <section className="section">
        <Container>
          <CtaBand
            title="Ready To See How It Works For You?"
            lead="Create your free account and take your first look at the research tools."
            primary={{ label: 'Get Started', href: '/register/' }}
            secondary={{ label: 'Explore Features', href: '/features/' }}
          />
        </Container>
      </section>
    </>
  );
}

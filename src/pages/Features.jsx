import Seo from '../components/Seo.jsx';
import { Container, SectionHead, PageHero, FeatureCard, CtaBand } from '../components/Ui.jsx';
import {
  IconGrid,
  IconTrendUp,
  IconChart,
  IconShield,
  IconFileText,
  IconSearch,
  IconGlobe,
  IconEye,
  IconAlert
} from '../components/Icons.jsx';

const features = [
  { icon: <IconGrid />, title: 'Pattern Recognition', text: 'Quantum inspired algorithms scan price data for repeating shapes that may signal a possible market setup.' },
  { icon: <IconTrendUp />, title: 'Trend Insights', text: 'Understand the general direction of a market with clear signals that are easy to read at a glance.' },
  { icon: <IconChart />, title: 'Market Overview', text: 'Bring market information together in one organised view instead of jumping between sources.' },
  { icon: <IconShield />, title: 'Risk Flags', text: 'See possible risk factors before you act, so every decision you make is better informed.' },
  { icon: <IconFileText />, title: 'Plain Language Reports', text: 'Summaries written for humans. Understand what the data means without the jargon.' },
  { icon: <IconSearch />, title: 'Research Desk', text: 'Keep your research tidy in one workspace and spend less time chasing scattered information.' },
  { icon: <IconGlobe />, title: 'Australian Market Focus', text: 'Tools built around the ASX, local reporting seasons, and the way Australians actually invest.' },
  { icon: <IconEye />, title: 'Easy To Use Layout', text: 'A clean, simple layout that makes sense from your first session. No training needed.' },
  { icon: <IconAlert />, title: 'Clear Risk Information', text: 'Honest risk guidance included at every step. No promises, no hype, just the full picture.' }
];

export default function Features() {
  return (
    <>
      <Seo
        title="Features | Quantum AI Investing Australia"
        description="Explore Quantum AI Investing features: pattern recognition, trend insights, risk flags, plain language reports and more. Built for Australian investors."
      />
      <PageHero
        eyebrow="Features"
        title="Every Tool You Need To Research Smarter"
        lead="Every quantum AI investment starts with research you can trust. A focused set of tools built around patterns, trends, risk and clear analysis."
      />

      <section className="section">
        <Container>
          <div className="card-grid cols-3">
            {features.map((f) => (
              <FeatureCard key={f.title} icon={f.icon} title={f.title}>
                {f.text}
              </FeatureCard>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHead
            eyebrow="Why It Matters"
            title="Features That Respect Your Time"
            lead="You do not need a hundred buttons you will never press. You need a small set of tools that actually help. That is exactly what you get."
          />
        </Container>
      </section>

      <section className="section">
        <Container>
          <CtaBand
            title="Ready To Try These Features?"
            lead="Create your free account and explore every tool at your own pace."
            primary={{ label: 'Get Started', href: '/register/' }}
            secondary={{ label: 'See How It Works', href: '/how-it-works/' }}
          />
        </Container>
      </section>
    </>
  );
}

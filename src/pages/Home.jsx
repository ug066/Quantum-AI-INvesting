import { useEffect, useRef } from 'react';
import Seo from '../components/Seo.jsx';
import {
  Container,
  SectionHead,
  BtnLink,
  FeatureCard,
  BigFeatureCard,
  Steps,
  PlatformBlocks,
  FaqList,
  Checklist
} from '../components/Ui.jsx';
import {
  IconChart,
  IconGrid,
  IconTrendUp,
  IconShield,
  IconSearch,
  IconFileText,
  IconEye,
  IconClock,
  IconCheck,
  IconAlert,
  IconArrowRight
} from '../components/Icons.jsx';
import { QuantumOrbit } from '../components/Visuals.jsx';
import RegisterForm from '../components/RegisterForm.jsx';

const heroPoints = [
  { icon: <IconFileText />, text: 'Information And Analysis, Not Financial Advice' },
  { icon: <IconCheck />, text: 'You Stay In Control Of Every Decision' },
  { icon: <IconAlert />, text: 'Risk Information Included At Every Step' }
];

const exploreCards = [
  { icon: <IconChart />, title: 'Market Overview', text: 'Bring market information together so you can see the bigger picture without jumping between dozens of tabs.' },
  { icon: <IconGrid />, title: 'Pattern Spotting', text: 'See possible patterns and setups that are easy to miss when you review charts by hand.' },
  { icon: <IconTrendUp />, title: 'Trend Reading', text: 'Understand the general direction of a market with clear, easy to read signals.' },
  { icon: <IconShield />, title: 'Risk Awareness', text: 'See possible risk factors before you act, so every choice you make is better informed.' },
  { icon: <IconSearch />, title: 'Research Desk', text: 'Keep your research organised in one place and spend less time chasing scattered information.' },
  { icon: <IconFileText />, title: 'Plain Language', text: 'Simple summaries that explain what the data actually means, without the jargon.' }
];

const howSteps = [
  { title: 'Browse The Market', text: 'Look through the Australian and global markets that interest you, and get comfortable with how the platform lays things out.' },
  { title: 'Review The Patterns', text: 'Let the tools point out repeating price patterns and market structures worth a second look.' },
  { title: 'Read The Insights', text: 'Go through the plain language summaries and signals so you understand what the data is telling you.' },
  { title: 'Weigh The Risk', text: 'Think about what could go wrong, not just what could go right, before you commit.' },
  { title: 'Make The Call', text: 'Combine the research with your own goals and make the decision that suits you best.' }
];

const keyFeatures = [
  {
    icon: <IconGrid />,
    title: 'Pattern Recognition',
    text: 'Quantum inspired algorithms scan price data for repeating shapes and structures that may signal a possible market setup. They help you notice patterns you might otherwise miss, so you can decide whether they are worth acting on.',
    bullets: ['Spot possible chart patterns', 'Review setups faster', 'Use patterns as a starting point']
  },
  {
    icon: <IconShield />,
    title: 'Risk Management',
    text: 'Good investing is as much about managing the downside as chasing the upside. Quantum AI Investing helps you consider possible risk before you commit, so your decisions are grounded in the full picture.',
    bullets: ['Consider risk before acting', 'Understand possible downside', 'Invest with more confidence']
  },
  {
    icon: <IconChart />,
    title: 'Stock Analysis',
    text: 'AI assisted analysis helps you review stock and market information in one place. Instead of jumping between sources, you get a clear, organised view of the data that matters.',
    bullets: ['Review stocks efficiently', 'Bring data together', 'Clear summaries in plain language']
  },
  {
    icon: <IconClock />,
    title: 'Backtesting Of Strategies',
    text: 'Test your ideas against historical market data before you risk real money. See how a strategy would have performed in the past, so you can refine it with more confidence.',
    bullets: ['Test ideas on historical data', 'Refine strategies before committing', 'Learn from past market behaviour']
  }
];

const benefitCards = [
  { icon: <IconClock />, title: 'Save Research Time', text: 'Get through the market information you need in minutes, not an entire evening.' },
  { icon: <IconEye />, title: 'Spot Patterns Sooner', text: 'Notice repeating market shapes while they are still forming, not after they have passed.' },
  { icon: <IconChart />, title: 'See The Bigger Picture', text: 'Bring stocks, trends and risk into one organised view instead of twenty open tabs.' },
  { icon: <IconFileText />, title: 'Understand The Data', text: 'Plain language summaries mean you do not need a finance degree to follow along.' },
  { icon: <IconShield />, title: 'Consider Risk First', text: 'See possible downsides clearly, so surprises are less likely to catch you out.' },
  { icon: <IconTrendUp />, title: 'Learn As You Go', text: 'Every session builds your market knowledge, whether you are new or experienced.' }
];

const processItems = [
  {
    title: 'Gather The Data',
    text: 'The platform collects market information from available sources and brings it together in one place.'
  },
  {
    title: 'Analyse The Patterns',
    text: 'Quantum inspired algorithms scan the data for repeating patterns, trends and possible setups.'
  },
  {
    title: 'Plain Language Insights',
    text: 'Findings are turned into clear summaries and signals that are easy to understand.'
  },
  {
    title: 'Your Decision',
    text: 'You review the information, consider the risk, and make the call yourself.'
  }
];

const faqs = [
  {
    q: 'What Types Of Investors Is Quantum AI Investing Suitable For?',
    a: 'Quantum AI Investing suits people who want a clearer, more organised way to research markets. It works for beginners who are still learning how markets behave, and for experienced traders who want to speed up their research. The tools focus on information and analysis, not automatic trading decisions.'
  },
  {
    q: 'Is Quantum AI Investing Legit?',
    a: 'Quantum AI Investing provides informational tools for market research and analysis. It is not a broker, and it does not hold or trade your money on your behalf. As with any financial tool, do your own research and read the risk disclaimer before you start.'
  },
  {
    q: 'Does Quantum AI Investing Work?',
    a: 'Quantum AI tools can help you work through market information more quickly, but they do not remove risk. They can assist with pattern recognition, trend analysis and research. What they cannot do is predict markets with certainty.'
  },
  {
    q: 'Is There A Quantum AI Investing App?',
    a: 'Quantum AI Investing is accessed through a web based platform, so you can use it from most devices with an internet connection. For the latest information on device support and access options, check the platform directly.'
  },
  {
    q: 'Are Quantum AI Investing Platforms Legit?',
    a: 'Legitimacy varies from one product to another, so always check a platform terms, privacy policy and risk disclaimer before you commit. A good platform is clear about what it does, honest about risk, and never promises guaranteed returns. Be wary of any platform that claims you can make money automatically or with no risk.'
  },
  {
    q: 'How Do I Get Started With Quantum AI Investing?',
    a: 'Start by exploring the platform and the resources on this site. Read through how the tools work, review the features that matter to you, and make sure you understand the risks. When you are ready, get in touch through the contact page and our team can point you in the right direction.'
  },
  {
    q: 'How To Invest In Quantum AI',
    a: 'A quantum AI investment starts with research, not a deposit. Learn how the tools work, understand the risks, and start small with money you can afford to lose. Quantum AI Investing gives you the research side, so your decisions are based on clear information. Speak to a licensed adviser if you want guidance on your own situation.'
  },
  {
    q: 'Can I Invest In Quantum AI',
    a: 'You can use quantum AI tools to research markets and support your own investing decisions. Quantum AI Investing is a research platform, not an investment product and not a broker. You invest through your own accounts, using your own judgement, with the tools there to help you understand the market better.'
  },
  {
    q: 'Is Quantum AI Real',
    a: 'Yes, the technology is real, and so are the limits around it. Quantum AI combines smart algorithms with market data to spot patterns and trends faster than a person could. What is not real is any promise of guaranteed profits. A genuine tool helps with research. It never claims to see the future.'
  },
  {
    q: 'How Do I Start Quantum AI Trading',
    a: 'Start by signing up for a free Quantum AI Investing account. Explore the market overview, review the plain language insights, and read the risk disclaimer carefully. Then make your own decisions with your own accounts. Remember that trading carries risk, and no tool removes it.'
  }
];

function TradingViewTicker() {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    container.innerHTML = '';
    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    container.appendChild(widget);
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: 'ASX:XJO', title: 'ASX 200' },
        { proName: 'ASX:BHP', title: 'BHP' },
        { proName: 'ASX:CBA', title: 'CommBank' },
        { proName: 'ASX:CSL', title: 'CSL' },
        { proName: 'ASX:FMG', title: 'Fortescue' },
        { proName: 'OANDA:AUDUSD', title: 'AUD/USD' },
        { proName: 'OANDA:XAUUSD', title: 'Gold' },
        { proName: 'BITSTAMP:BTCUSD', title: 'Bitcoin' },
        { proName: 'FOREXCOM:SPXUSD', title: 'S&P 500' },
        { proName: 'NASDAQ:IXIC', title: 'Nasdaq' },
        { proName: 'NASDAQ:TSLA', title: 'Tesla' },
        { proName: 'NASDAQ:AAPL', title: 'Apple' }
      ],
      showSymbolLogo: false,
      isTransparent: true,
      displayMode: 'compact',
      colorTheme: 'dark',
      locale: 'en'
    });
    container.appendChild(script);
    return () => {
      container.innerHTML = '';
    };
  }, []);

  return (
    <div className="tv-ticker">
      <div className="tradingview-widget-container" ref={ref}>
        <div className="tradingview-widget-container__widget" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="Quantum AI Investing Australia | Smart Research Tools"
        description="Quantum AI Investing helps Australians research markets, spot patterns and track trends. Explore features and get started free today."
      />

      {/* 1. hero */}
      <section className="hero">
        <Container>
          <div className="hero-inner">
            <h1>Quantum AI Investing For Australia</h1>
            <p className="sub-heading">Research Tools Built For Australian Investors</p>
            <div className="hero-actions">
              <a
                href="#signup"
                className="btn btn-lg"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('signup')?.scrollIntoView({ behavior: 'auto', block: 'start' });
                }}
              >
                Get Started
                <IconArrowRight width={18} height={18} />
              </a>
              <BtnLink to="/ai-trading/" variant="ghost" size="lg">
                Explore AI Trading
              </BtnLink>
            </div>
            <ul className="hero-points">
              {heroPoints.map((p) => (
                <li key={p.text}>
                  {p.icon}
                  {p.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-visual">
            <img src="/images/quantum-investing-img001.webp" alt="Quantum AI Investing platform view" />
          </div>
        </Container>
      </section>

      {/* 2. tradingview ticker tape */}
      <TradingViewTicker />

      {/* 3. why explore */}
      <section className="section">
        <Container>
          <SectionHead
            eyebrow="Why Explore Quantum AI Investing"
            title="Practical Tools For Clearer Market Decisions"
            lead="Quantum AI Investing is built around one idea: clearer research leads to calmer decisions. You get the tools to understand markets without the overwhelm."
          />
          <div className="card-grid cols-3">
            {exploreCards.map((c) => (
              <FeatureCard key={c.title} icon={c.icon} title={c.title}>
                {c.text}
              </FeatureCard>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. what is quantum ai investing */}
      <section className="section-light">
        <Container>
          <div className="split">
            <div>
              <SectionHead eyebrow="What Is Quantum AI Investing" title="What Is Quantum AI Investing?" align="left" />
              <div className="text-block">
                <p>
                  Quantum AI Investing is a set of quantum inspired research tools that help you
                  understand financial markets. Instead of scrolling through endless charts and
                  headlines, the platform gathers market data, flags possible patterns, and
                  explains it in plain English.
                </p>
                <p>
                  It focuses on three things: <strong>bringing market information together</strong>,{' '}
                  <strong>spotting possible patterns and trends</strong>, and{' '}
                  <strong>flagging risk</strong> so your decisions are grounded in the full picture.
                </p>
                <p>
                  You can use it to review Australian and global stocks, track market movements,
                  and organise your research. The platform supports your thinking. It never makes
                  decisions for you.
                </p>
                <p>
                  A quantum AI investment tool earns its place by making your research faster and
                  clearer, not by making promises.
                </p>
              </div>
              <Checklist
                items={[
                  'Research tools, not financial advice',
                  'You always make the final call',
                  'Plain language, no walls of jargon'
                ]}
              />
            </div>
            <div className="split-visual">
              <img
                className="portrait"
                src="/images/quantum-investing-img002.webp"
                alt="Quantum AI Investing research dashboard"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 5. getting started steps */}
      <section className="section">
        <Container>
          <SectionHead
            eyebrow="Getting Started"
            title="How To Use Quantum AI Investing In Australia"
            lead="Five simple steps. The tools support your research, but every decision stays with you."
          />
          <Steps items={howSteps} />
        </Container>
      </section>

      {/* 6. key features */}
      <section className="section-light">
        <Container>
          <SectionHead
            eyebrow="Key Features"
            title="A Focused Set Of Research Tools"
            lead="Built around patterns, trends, risk and plain language analysis. Nothing extra, nothing missing."
          />
          <div className="card-grid cols-2">
            {keyFeatures.map((f) => (
              <BigFeatureCard key={f.title} icon={f.icon} title={f.title} bullets={f.bullets}>
                {f.text}
              </BigFeatureCard>
            ))}
          </div>
          <div className="center mt-40">
            <BtnLink to="/features/" variant="ghost">
              Explore All Features
            </BtnLink>
            <a href="https://vectorai360.com/" className="btn btn-primary">
              Join Now
            </a>
          </div>
        </Container>
      </section>

      {/* 7. what is quantum ai trading */}
      <section className="section">
        <Container>
          <div className="split">
            <div>
              <SectionHead eyebrow="Quantum AI Trading" title="What Is Quantum AI Trading?" align="left" />
              <div className="text-block">
                <p>
                  Quantum AI trading means using smart software to help you research and analyse
                  markets. The tools process large amounts of market data quickly, spot repeating
                  patterns, and present the findings in plain language.
                </p>
                <p>
                  A quantum AI trading platform like Quantum AI Investing is built around that
                  idea. The software does the heavy lifting with data, and you keep every decision
                  in your own hands.
                </p>
                <p>
                  But no tool can see the future. Markets are unpredictable, and nothing can
                  guarantee an outcome. Quantum AI investing provides information and analysis.{' '}
                  <strong>The decision, and the risk, always sit with you.</strong>
                </p>
              </div>
              <div className="hero-actions" style={{ justifyContent: 'flex-start' }}>
                <BtnLink to="/ai-trading/">Explore AI Trading</BtnLink>
                <BtnLink to="/how-it-works/" variant="ghost">
                  See How It Works
                </BtnLink>
              </div>
            </div>
            <div className="split-visual">
              <QuantumOrbit tone="black" />
            </div>
          </div>
        </Container>
      </section>

      {/* 8. benefits */}
      <section className="section-light">
        <Container>
          <SectionHead
            eyebrow="The Benefits"
            title="Why Use Quantum AI Investing Tools?"
            lead="These tools will not make decisions for you. They help you do your own best thinking, faster."
          />
          <div className="card-grid cols-3">
            {benefitCards.map((c) => (
              <FeatureCard key={c.title} icon={c.icon} title={c.title}>
                {c.text}
              </FeatureCard>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. how it works */}
      <section className="section">
        <Container>
          <SectionHead
            eyebrow="The Process"
            title="How Quantum AI Investing Works"
            lead="Four simple stages, from raw market data to your own informed decision."
          />
          <div className="platform-grid">
            <div>
              <PlatformBlocks items={processItems} />
            </div>
            <div className="platform-visual">
              <img
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop"
                alt="Trading charts and market analysis on a monitor"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 10. review cta */}
      <section className="section-light">
        <Container>
          <SectionHead
            eyebrow="Quantum AI Investing Review Australia"
            title="Want A Closer Look First?"
            lead="Our review page walks through what Quantum AI Investing is, how it works, who it suits, and what to keep in mind. An honest look at the platform, not a sales pitch."
          />
          <div className="center">
            <BtnLink to="/quantum-ai-investing-review-australia/" size="lg" icon>
              Read The Quantum AI Investing Review
            </BtnLink>
          </div>
        </Container>
      </section>

      {/* 11. made for australia */}
      <section className="section">
        <Container>
          <div className="split">
            <div>
              <SectionHead eyebrow="Made For Australia" title="Built With Australian Investors In Mind" align="left" />
              <p className="text-large" style={{ color: 'var(--muted)' }}>
                Australian investors approach the market in their own way, and Quantum AI
                Investing reflects that. The platform is designed for people who want to understand
                the Australian share market, research local and global stocks, and make considered
                decisions.
              </p>
              <Checklist
                items={[
                  'Australian share market focus',
                  'Research tools for local and global stocks',
                  'Plain language with Australian spelling and context',
                  'Risk awareness built into the experience'
                ]}
              />
            </div>
            <div className="split-visual">
              <img
                src="/images/quantum-investing-img003.webp"
                alt="Quantum AI Investing built for Australian investors"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 12. faq */}
      <section className="section-light">
        <Container>
          <SectionHead eyebrow="Common Questions" title="Frequently Asked Questions" />
          <FaqList items={faqs} />
          <div className="center mt-40">
            <BtnLink to="/faq/" variant="ghost">
              See All FAQs
            </BtnLink>
          </div>
        </Container>
      </section>

      {/* 13. signup form */}
      <section className="section" id="signup">
        <Container>
          <SectionHead
            eyebrow="Get Started"
            title="Ready To Explore Quantum AI Investing?"
            lead="Discover practical quantum AI powered research tools built for Australian investors. Sign up free in under a minute."
          />
          <div className="reg-layout">
            <div>
              <Checklist
                items={[
                  'Free access to research and analysis tools',
                  'No credit card needed to get started',
                  'Plain language market insights',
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
              <p className="risk-note">
                <strong>Please note:</strong> Trading and investing carry risk. You could lose some
                or all of the money you invest. Quantum AI Investing provides research tools only,
                not financial advice. Past performance does not guarantee future results.
              </p>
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

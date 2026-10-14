import Seo from '../components/Seo.jsx';
import { Container, PageHero, FaqList, CtaBand } from '../components/Ui.jsx';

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
    q: 'Do I Need Experience To Use Quantum AI Investing Tools?',
    a: 'No. Quantum AI Investing presents market information in plain, clear language, so you do not need a finance background to get value from it. It is still important to understand the basics of investing and risk before you commit real money. The tools support your research. They do not make decisions for you.'
  },
  {
    q: 'How Much Does Quantum AI Investing Cost?',
    a: 'Signing up is free. You can explore the research tools and see whether they suit you before committing to anything. Any costs are explained clearly before you pay a cent.'
  },
  {
    q: 'Can I Use Quantum AI Investing On My Phone?',
    a: 'Yes. The platform is web based, so it works on phones, tablets and computers with an internet connection. Your research follows you across devices.'
  },
  {
    q: 'Is Quantum AI Investing A Broker?',
    a: 'No. Quantum AI Investing provides research and analysis tools. It does not hold your money, execute trades, or act as a broker. You always deal with your own decisions and your own accounts.'
  },
  {
    q: 'How To Invest In Quantum AI',
    a: 'Quantum AI investing starts with research, not a deposit. Learn how the tools work, understand the risks, and start small with money you can afford to lose. Quantum AI Investing gives you the research side, so your decisions are based on clear information. Speak to a licensed adviser if you want guidance on your own situation.'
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

export default function Faq() {
  return (
    <>
      <Seo
        title="FAQ | Quantum AI Investing Australia"
        description="Answers to common questions about Quantum AI Investing, quantum AI investing, risk and getting started in Australia. Read the full FAQ."
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        lead="Straight answers to the questions Australian investors ask us most."
      />

      <section className="section">
        <Container>
          <FaqList items={faqs} />
        </Container>
      </section>

      <section className="section">
        <Container>
          <CtaBand
            title="Still Have Questions?"
            lead="Send your details and our Australian team will answer everything you want to know."
            primary={{ label: 'Contact Us', href: '/contact/' }}
            secondary={{ label: 'Get Started', href: '/register/' }}
          />
        </Container>
      </section>
    </>
  );
}

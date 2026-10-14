import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Register from './pages/Register.jsx';
import Contact from './pages/Contact.jsx';
import AiTrading from './pages/AiTrading.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import Features from './pages/Features.jsx';
import Review from './pages/Review.jsx';
import Faq from './pages/Faq.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import Terms from './pages/Terms.jsx';
import RiskDisclaimer from './pages/RiskDisclaimer.jsx';
import ThankYou from './pages/ThankYou.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register/" element={<Register />} />
          <Route path="/contact/" element={<Contact />} />
          <Route path="/ai-trading/" element={<AiTrading />} />
          <Route path="/how-it-works/" element={<HowItWorks />} />
          <Route path="/features/" element={<Features />} />
          <Route path="/quantum-ai-investing-review-australia/" element={<Review />} />
          <Route path="/faq/" element={<Faq />} />
          <Route path="/privacy-policy/" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions/" element={<Terms />} />
          <Route path="/risk-disclaimer/" element={<RiskDisclaimer />} />
          <Route path="/thank-you/" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

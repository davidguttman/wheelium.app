import { useEffect } from 'react';
import HeroSection from './components/HeroSection/HeroSection';
import FeaturesSection from './components/FeaturesSection/FeaturesSection';
import Footer from './components/Footer/Footer';
import { trackPageview } from '../../utils/marketing';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  useEffect(() => {
    trackPageview();
  }, []);

  return (
    <main className="landing-page">
      <a href="https://app.wheelium.app" className="login-btn" target="_blank" rel="noopener noreferrer">Log in</a>
      <div className="stars-container">
        <div className="stars-sm"></div>
        <div className="stars-md"></div>
      </div>
      <div className="horizon-glow"></div>
      <div className="content-wrapper">
        <HeroSection />
        <FeaturesSection />
        <Footer />
      </div>
    </main>
  );
};

export default LandingPage;

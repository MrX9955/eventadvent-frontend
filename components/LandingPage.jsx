// Landing Page Components
import Header from './landing/Header';
import HeroSection from './landing/HeroSection';
import DashboardAnalytics from './landing/DashboardAnalytics';
import TrustedBySection from './landing/TrustedBySection';
import EventFlexibility from './landing/EventFlexibility';
import AwardWinningSolutions from './landing/AwardWinningSolutions';
import InteractiveTabSection from './landing/InteractiveTabSection';
import StatisticsSection from './landing/StatisticsSection';
import CustomerTestimonials from './landing/CustomerTestimonials';
import MobileAppShowcase from './landing/MobileAppShowcase';
import SecuritySection from './landing/SecuritySection';
import FinalCTA from './landing/FinalCTA';
import FooterCTA from './landing/FooterCTA';
import Footer from './landing/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Header />
      {/* Add padding-top to account for fixed header (48px top nav + 64px bottom nav = 112px) */}
      <div className="pt-28">
        <HeroSection />
      <DashboardAnalytics />
      <TrustedBySection />
      <EventFlexibility />
      <AwardWinningSolutions />
      <InteractiveTabSection />
      <StatisticsSection />
      <CustomerTestimonials />
      <MobileAppShowcase />
      <SecuritySection />
      <FinalCTA />
      <FooterCTA />
      <Footer />
      </div>
    </div>
  );
};

export default LandingPage;
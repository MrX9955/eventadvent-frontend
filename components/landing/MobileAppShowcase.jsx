import MobileAppFeatures from './mobile-app/MobileAppFeatures';
import PhoneMockups from './mobile-app/PhoneMockups';

const MobileAppShowcase = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <MobileAppFeatures />
          <PhoneMockups />
        </div>
      </div>
    </div>
  );
};

export default MobileAppShowcase;
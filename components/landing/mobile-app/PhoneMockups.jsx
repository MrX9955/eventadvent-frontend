import PhoneMockup from './PhoneMockup';

const PhoneMockups = () => {
  return (
    <div className="relative">
      <div className="flex justify-center space-x-6">
        <div className="relative">
          <PhoneMockup type="schedule" activeIcon="schedule" />
        </div>

        <div className="relative mt-8">
          <PhoneMockup type="network" activeIcon="network" />
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute -top-4 -left-4 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"></div>
      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-purple-500/20 rounded-full blur-xl"></div>
    </div>
  );
};

export default PhoneMockups;

import SecurityDashboard from './security/SecurityDashboard';
import SecurityFeatures from './security/SecurityFeatures';

const SecuritySection = () => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-700 py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-40 h-40 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute top-1/4 right-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Security By Design. Privacy By Default.
          </h2>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Plan your event worry-free with EventAdventHub. Without ad trackers, third-party cookies, or data 
            mining. We're fully compliant with international security standards, and own our entire tech stack 
            and data centers — which means that all your information is in safe hands.
          </p>
        </div>

        <SecurityDashboard />
        <SecurityFeatures />
      </div>
    </div>
  );
};

export default SecuritySection;
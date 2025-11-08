import { Calendar, Users, Globe, TrendingUp } from 'lucide-react';

const StatisticsSection = () => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-700 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Trusted By Event Professionals Worldwide
          </h2>
          <p className="text-xl text-blue-100">
            Join thousands of successful events powered by EventAdventHub
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Events Hosted */}
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">100K+</div>
              <div className="text-lg text-blue-100 font-medium">Events Hosted</div>
              <div className="text-sm text-blue-200 mt-2">Successfully managed events of all sizes</div>
            </div>
          </div>

          {/* Event Planners */}
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">50K+</div>
              <div className="text-lg text-blue-100 font-medium">Event Planners</div>
              <div className="text-sm text-blue-200 mt-2">Professional planners trust our platform</div>
            </div>
          </div>

          {/* Countries */}
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">165+</div>
              <div className="text-lg text-blue-100 font-medium">Countries</div>
              <div className="text-sm text-blue-200 mt-2">Global reach across all continents</div>
            </div>
          </div>

          {/* Total Attendees */}
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">1.6M+</div>
              <div className="text-lg text-blue-100 font-medium">Total Attendees</div>
              <div className="text-sm text-blue-200 mt-2">People connected through our events</div>
            </div>
          </div>
        </div>

        {/* Additional Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">99.9%</div>
            <div className="text-blue-100">Platform Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">24/7</div>
            <div className="text-blue-100">Customer Support</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">4.8/5</div>
            <div className="text-blue-100">Customer Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsSection;
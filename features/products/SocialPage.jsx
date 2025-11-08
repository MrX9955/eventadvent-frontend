import { useContext } from 'react';
import { PageContext } from '../../context/PageContext';

const SocialPage = () => {
  const { navigate } = useContext(PageContext);

  const platforms = [
    { name: 'Facebook', icon: '📘', color: 'bg-blue-500' },
    { name: 'Twitter', icon: '🐦', color: 'bg-sky-400' },
    { name: 'Instagram', icon: '📷', color: 'bg-pink-500' },
    { name: 'LinkedIn', icon: '💼', color: 'bg-blue-700' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-orange-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-pink-600 to-orange-600 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-pink-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Social</h1>
              <p className="text-xl md:text-2xl mb-8 text-pink-100">
                Manage all your event social media from one powerful dashboard
              </p>
              <button className="bg-white text-pink-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-pink-50 transition-all transform hover:scale-105 shadow-lg">
                Connect Accounts
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {platforms.map((platform, index) => (
                <div
                  key={index}
                  className={`${platform.color} rounded-xl p-6 text-white shadow-lg transform hover:scale-110 transition-all duration-300 cursor-pointer`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-4xl mb-2">{platform.icon}</div>
                  <div className="font-semibold">{platform.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          One Dashboard, All Platforms
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-2xl font-bold mb-3">Schedule Posts</h3>
            <p className="text-gray-600">Plan and schedule event promotions across all platforms</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">Analytics</h3>
            <p className="text-gray-600">Track engagement and reach for all your event posts</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-2xl font-bold mb-3">Unified Inbox</h3>
            <p className="text-gray-600">Respond to all messages from one central location</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-pink-600 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">10x</div>
              <div className="text-pink-200">More Engagement</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">5hrs</div>
              <div className="text-pink-200">Saved Per Week</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100+</div>
              <div className="text-pink-200">Platforms Supported</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Amplify Your Event Reach?</h2>
        <button className="bg-gradient-to-r from-pink-600 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105">
          Start Free Trial
        </button>
      </div>
    </div>
  );
};

export default SocialPage;

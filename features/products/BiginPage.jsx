import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { PageContext } from '../../context/PageContext';

const BiginPage = () => {
  const { navigate } = useContext(PageContext);
  const { t } = useTranslation();

  const features = [
    {
      icon: '👥',
      title: 'Contact Management',
      description: 'Organize attendees, sponsors, and vendors in one place'
    },
    {
      icon: '🎫',
      title: 'Lead Tracking',
      description: 'Track potential attendees from inquiry to registration'
    },
    {
      icon: '📞',
      title: 'Communication Hub',
      description: 'All conversations with attendees in one unified inbox'
    },
    {
      icon: '🔔',
      title: 'Smart Reminders',
      description: 'Never miss a follow-up with automated reminders'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-teal-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 to-teal-600 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-green-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Bigin</h1>
              <p className="text-xl md:text-2xl mb-8 text-green-100">
                Simple CRM for event organizers. Manage relationships, not spreadsheets.
              </p>
              <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all transform hover:scale-105 shadow-lg">
                Try Bigin Free
              </button>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl p-6 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 bg-green-50 p-4 rounded-lg">
                    <div className="w-12 h-12 bg-green-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-3 bg-green-200 rounded w-3/4 mb-2"></div>
                      <div className="h-2 bg-green-100 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 bg-teal-50 p-4 rounded-lg">
                    <div className="w-12 h-12 bg-teal-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-3 bg-teal-200 rounded w-3/4 mb-2"></div>
                      <div className="h-2 bg-teal-100 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Relationship Management Made Simple
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Start Building Better Relationships Today</h2>
          <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all transform hover:scale-105 shadow-lg">
            Get Started Free
          </button>
        </div>
      </div>
    </div>
  );
};

export default BiginPage;

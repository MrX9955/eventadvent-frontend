import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { PageContext } from '../../context/PageContext';

const MarketingPlusPage = () => {
  const { navigate } = useContext(PageContext);
  const { t } = useTranslation();

  const features = [
    {
      icon: '📧',
      title: 'Email Campaigns',
      description: 'Send personalized event invitations and reminders to your attendees'
    },
    {
      icon: '🎯',
      title: 'Targeted Marketing',
      description: 'Reach the right audience with smart segmentation and targeting'
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Track campaign performance and attendee engagement in real-time'
    },
    {
      icon: '🤖',
      title: 'Marketing Automation',
      description: 'Automate follow-ups, reminders, and post-event communications'
    },
    {
      icon: '🎨',
      title: 'Custom Templates',
      description: 'Beautiful, responsive email templates for every event type'
    },
    {
      icon: '📱',
      title: 'Multi-Channel',
      description: 'Reach attendees via email, SMS, and social media'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-purple-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Marketing Plus
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-purple-100">
                Supercharge your event marketing with powerful automation and analytics
              </p>
              <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-50 transition-all transform hover:scale-105 shadow-lg">
                Start Free Trial
              </button>
            </div>
            <div className="relative animate-float">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="text-6xl mb-4">📈</div>
                <div className="space-y-3">
                  <div className="bg-white/20 h-4 rounded-full w-full animate-pulse"></div>
                  <div className="bg-white/20 h-4 rounded-full w-3/4 animate-pulse delay-100"></div>
                  <div className="bg-white/20 h-4 rounded-full w-5/6 animate-pulse delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
          Everything You Need to Market Your Events
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16">
          Powerful tools to reach more attendees and boost engagement
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-purple-200">Email Delivery Rate</div>
            </div>
            <div className="animate-fade-in delay-100">
              <div className="text-5xl font-bold mb-2">3x</div>
              <div className="text-purple-200">Higher Engagement</div>
            </div>
            <div className="animate-fade-in delay-200">
              <div className="text-5xl font-bold mb-2">50%</div>
              <div className="text-purple-200">Time Saved</div>
            </div>
            <div className="animate-fade-in delay-300">
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-purple-200">Automation</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-900">
          Ready to Transform Your Event Marketing?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Join thousands of event organizers who trust Marketing Plus
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-700 transition-all transform hover:scale-105 shadow-lg">
            Get Started Free
          </button>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all border-2 border-purple-600">
            Schedule Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarketingPlusPage;

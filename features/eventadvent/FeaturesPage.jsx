import { useContext, useState } from 'react';
import { PageContext } from '../../context/PageContext';

const FeaturesPage = () => {
  const { navigate } = useContext(PageContext);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Features', icon: '⭐' },
    { id: 'registration', name: 'Registration', icon: '🎫' },
    { id: 'management', name: 'Management', icon: '📊' },
    { id: 'engagement', name: 'Engagement', icon: '💬' },
    { id: 'analytics', name: 'Analytics', icon: '📈' }
  ];

  const features = [
    { category: 'registration', icon: '🎟️', title: 'Online Registration', description: 'Customizable registration forms with payment integration' },
    { category: 'registration', icon: '💳', title: 'Payment Processing', description: 'Accept payments via credit cards, PayPal, and more' },
    { category: 'registration', icon: '🎫', title: 'Ticket Management', description: 'Create multiple ticket types with early bird pricing' },
    { category: 'management', icon: '📅', title: 'Event Calendar', description: 'Manage multiple events with a unified calendar view' },
    { category: 'management', icon: '👥', title: 'Attendee Management', description: 'Track registrations, check-ins, and attendee data' },
    { category: 'management', icon: '🎤', title: 'Speaker Management', description: 'Coordinate speakers, sessions, and schedules' },
    { category: 'engagement', icon: '📱', title: 'Mobile App', description: 'Branded mobile app for attendees' },
    { category: 'engagement', icon: '💬', title: 'Live Chat', description: 'Real-time communication with attendees' },
    { category: 'engagement', icon: '🔔', title: 'Push Notifications', description: 'Send instant updates to attendees' },
    { category: 'analytics', icon: '📊', title: 'Real-time Analytics', description: 'Track registrations and engagement in real-time' },
    { category: 'analytics', icon: '📈', title: 'Custom Reports', description: 'Generate detailed reports and insights' },
    { category: 'analytics', icon: '💰', title: 'Revenue Tracking', description: 'Monitor ticket sales and revenue streams' }
  ];

  const filteredFeatures = activeCategory === 'all' 
    ? features 
    : features.filter(f => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-indigo-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Powerful Features for Every Event
            </h1>
            <p className="text-xl md:text-2xl text-indigo-100 mb-8">
              Everything you need to create, manage, and grow successful events
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-0 bg-white shadow-md z-40 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all transform hover:scale-105 ${
                  activeCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Integration Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Seamless Integrations
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {['Stripe', 'PayPal', 'Zoom', 'Mailchimp', 'Slack', 'Google Analytics', 'Salesforce', 'HubSpot'].map((integration, i) => (
              <div key={i} className="bg-white rounded-lg p-6 text-center shadow hover:shadow-lg transition-all">
                <div className="text-3xl mb-2">🔗</div>
                <div className="font-semibold text-gray-900">{integration}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience All Features?</h2>
          <p className="text-xl text-indigo-100 mb-8">Start your free trial today. No credit card required.</p>
          <button className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-indigo-50 transition-all transform hover:scale-105 shadow-lg">
            Start Free Trial
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;

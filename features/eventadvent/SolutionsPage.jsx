import { useContext } from 'react';
import { PageContext } from '../../context/PageContext';

const SolutionsPage = () => {
  const { navigate } = useContext(PageContext);

  const solutions = [
    {
      title: 'Corporate Events',
      icon: '🏢',
      color: 'from-blue-500 to-cyan-500',
      description: 'Perfect for conferences, seminars, and corporate gatherings',
      features: ['Team building events', 'Product launches', 'Annual meetings', 'Training sessions']
    },
    {
      title: 'Conferences & Summits',
      icon: '🎤',
      color: 'from-purple-500 to-pink-500',
      description: 'Manage large-scale conferences with multiple tracks',
      features: ['Multi-track sessions', 'Speaker management', 'Networking tools', 'Virtual attendance']
    },
    {
      title: 'Workshops & Training',
      icon: '📚',
      color: 'from-green-500 to-teal-500',
      description: 'Educational events and skill development programs',
      features: ['Registration limits', 'Certificate generation', 'Resource sharing', 'Attendance tracking']
    },
    {
      title: 'Festivals & Concerts',
      icon: '🎵',
      color: 'from-orange-500 to-red-500',
      description: 'Entertainment events with ticketing and crowd management',
      features: ['Tiered pricing', 'Venue mapping', 'Merchandise sales', 'VIP packages']
    },
    {
      title: 'Fundraisers & Galas',
      icon: '💝',
      color: 'from-rose-500 to-pink-500',
      description: 'Charity events and fundraising campaigns',
      features: ['Donation tracking', 'Auction management', 'Sponsor recognition', 'Tax receipts']
    },
    {
      title: 'Virtual Events',
      icon: '💻',
      color: 'from-indigo-500 to-blue-500',
      description: 'Fully online or hybrid event experiences',
      features: ['Live streaming', 'Virtual booths', 'Chat & Q&A', 'On-demand content']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-gray-800 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-gray-300 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Solutions for Every Event Type
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Tailored solutions that fit your unique event needs
            </p>
          </div>
        </div>
      </div>

      {/* Solutions Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-r ${solution.color} p-8 text-white`}>
                <div className="text-6xl mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{solution.title}</h3>
                <p className="text-white/90">{solution.description}</p>
              </div>
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {solution.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Success Stories Preview */}
      <div className="bg-gradient-to-r from-slate-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Trusted by Industry Leaders</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">10,000+</div>
              <div className="text-gray-300">Events Hosted</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">2M+</div>
              <div className="text-gray-300">Attendees Registered</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-gray-300">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-900">Find Your Perfect Solution</h2>
        <p className="text-xl text-gray-600 mb-8">Let's discuss how we can help your next event succeed</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-slate-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-slate-800 transition-all transform hover:scale-105 shadow-lg">
            Schedule Consultation
          </button>
          <button className="bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all border-2 border-slate-900">
            View Case Studies
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;

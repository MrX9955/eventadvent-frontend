import { useContext, useState } from 'react';
import { PageContext } from '../../context/PageContext';

const ResourcesPage = () => {
  const { navigate } = useContext(PageContext);
  const [activeTab, setActiveTab] = useState('guides');

  const resources = {
    guides: [
      { icon: '📖', title: 'Event Planning 101', description: 'Complete guide to planning successful events', time: '15 min read' },
      { icon: '🎯', title: 'Marketing Your Event', description: 'Strategies to boost event attendance', time: '10 min read' },
      { icon: '💰', title: 'Pricing Strategies', description: 'How to price your event tickets effectively', time: '12 min read' },
      { icon: '📊', title: 'Analytics Deep Dive', description: 'Understanding your event metrics', time: '20 min read' }
    ],
    videos: [
      { icon: '🎥', title: 'Platform Overview', description: 'Quick tour of EventAdventHub features', time: '5 min' },
      { icon: '🎬', title: 'Creating Your First Event', description: 'Step-by-step tutorial', time: '8 min' },
      { icon: '📹', title: 'Advanced Features', description: 'Unlock the full potential', time: '15 min' },
      { icon: '🎞️', title: 'Mobile App Guide', description: 'Using the mobile app effectively', time: '6 min' }
    ],
    webinars: [
      { icon: '🎓', title: 'Event Marketing Masterclass', description: 'Live session with industry experts', time: 'Dec 15, 2PM EST' },
      { icon: '💡', title: 'Hybrid Events Best Practices', description: 'Learn from successful organizers', time: 'Dec 20, 3PM EST' },
      { icon: '🚀', title: 'Scaling Your Events', description: 'Growth strategies for event businesses', time: 'Jan 5, 1PM EST' }
    ],
    templates: [
      { icon: '📄', title: 'Event Checklist', description: 'Complete planning checklist template', time: 'PDF' },
      { icon: '📧', title: 'Email Templates', description: 'Pre-written email campaigns', time: 'DOC' },
      { icon: '📋', title: 'Budget Planner', description: 'Event budget spreadsheet', time: 'XLSX' },
      { icon: '📝', title: 'Survey Questions', description: 'Post-event feedback templates', time: 'PDF' }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-cyan-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Resources & Learning Center
            </h1>
            <p className="text-xl md:text-2xl text-cyan-100 mb-8">
              Everything you need to master event management
            </p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-lg shadow-xl p-4">
          <div className="flex items-center">
            <svg className="w-6 h-6 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search resources..."
              className="flex-1 outline-none text-lg"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {['guides', 'videos', 'webinars', 'templates'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-full font-medium transition-all transform hover:scale-105 capitalize ${
                activeTab === tab
                  ? 'bg-cyan-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Resource Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources[activeTab].map((resource, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="text-5xl mb-4">{resource.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">{resource.title}</h3>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-cyan-600 font-medium">{resource.time}</span>
                <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Help Center */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Need More Help?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-2xl font-bold mb-2">Documentation</h3>
              <p className="text-cyan-100 mb-4">Comprehensive guides and API docs</p>
              <button className="text-white underline hover:text-cyan-200">Browse Docs</button>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-2xl font-bold mb-2">Community Forum</h3>
              <p className="text-cyan-100 mb-4">Connect with other organizers</p>
              <button className="text-white underline hover:text-cyan-200">Join Forum</button>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🎧</div>
              <h3 className="text-2xl font-bold mb-2">Support Team</h3>
              <p className="text-cyan-100 mb-4">Get help from our experts</p>
              <button className="text-white underline hover:text-cyan-200">Contact Support</button>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-2xl p-12 shadow-xl text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Stay Updated</h2>
          <p className="text-gray-600 mb-8">Get the latest resources, tips, and event industry insights</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;

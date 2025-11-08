import { useContext } from 'react';
import { PageContext } from '../../context/PageContext';

const MeetingPage = () => {
  const { navigate } = useContext(PageContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-red-600 to-rose-600 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-red-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Meeting</h1>
              <p className="text-xl md:text-2xl mb-8 text-red-100">
                Schedule meetings with attendees, sponsors, and speakers effortlessly
              </p>
              <button className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-50 transition-all transform hover:scale-105 shadow-lg">
                Schedule Meeting
              </button>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Your Calendar</h3>
                <div className="text-2xl">📅</div>
              </div>
              <div className="space-y-3">
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <div className="font-semibold text-gray-900">Team Sync</div>
                  <div className="text-sm text-gray-600">10:00 AM - 11:00 AM</div>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <div className="font-semibold text-gray-900">Sponsor Meeting</div>
                  <div className="text-sm text-gray-600">2:00 PM - 3:00 PM</div>
                </div>
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                  <div className="font-semibold text-gray-900">Speaker Briefing</div>
                  <div className="text-sm text-gray-600">4:00 PM - 5:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Everything You Need for Seamless Scheduling
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-4">🔗</div>
            <h3 className="text-2xl font-bold mb-3">Smart Scheduling</h3>
            <p className="text-gray-600">Share your availability and let attendees book time slots</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-4">🎥</div>
            <h3 className="text-2xl font-bold mb-3">Video Conferencing</h3>
            <p className="text-gray-600">Built-in video calls for virtual meetings</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-4">🔔</div>
            <h3 className="text-2xl font-bold mb-3">Auto Reminders</h3>
            <p className="text-gray-600">Automatic email and SMS reminders</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-4">🌍</div>
            <h3 className="text-2xl font-bold mb-3">Timezone Support</h3>
            <p className="text-gray-600">Automatic timezone detection and conversion</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">Meeting Analytics</h3>
            <p className="text-gray-600">Track attendance and engagement metrics</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="text-5xl mb-4">🔄</div>
            <h3 className="text-2xl font-bold mb-3">Calendar Sync</h3>
            <p className="text-gray-600">Sync with Google, Outlook, and Apple Calendar</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">1M+</div>
              <div className="text-red-200">Meetings Scheduled</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">99.9%</div>
              <div className="text-red-200">Uptime</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-red-200">Integrations</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-red-200">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Simplify Your Scheduling?</h2>
        <p className="text-xl text-gray-600 mb-8">Join thousands of event organizers worldwide</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-red-600 to-rose-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105">
            Start Free Trial
          </button>
          <button className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all border-2 border-red-600">
            Watch Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default MeetingPage;

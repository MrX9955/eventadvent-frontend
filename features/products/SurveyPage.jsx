import { useContext, useState } from 'react';
import { PageContext } from '../../context/PageContext';

const SurveyPage = () => {
  const { navigate } = useContext(PageContext);
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-yellow-600 to-amber-600 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-yellow-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Survey</h1>
              <p className="text-xl md:text-2xl mb-8 text-yellow-100">
                Gather valuable feedback and insights from your event attendees
              </p>
              <button className="bg-white text-yellow-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-50 transition-all transform hover:scale-105 shadow-lg">
                Create Survey
              </button>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Poll</h3>
              <p className="text-gray-700 mb-4">How was your event experience?</p>
              <div className="space-y-3">
                {['Excellent', 'Good', 'Average', 'Poor'].map((option, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedOption(option)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedOption === option
                        ? 'border-yellow-500 bg-yellow-50'
                        : 'border-gray-200 hover:border-yellow-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{option}</span>
                      {selectedOption === option && <span className="text-yellow-500">✓</span>}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Powerful Survey Tools for Events
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-xl font-bold mb-3">Custom Forms</h3>
            <p className="text-gray-600">Create surveys tailored to your event needs</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-3">Real-time Results</h3>
            <p className="text-gray-600">See responses as they come in</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-3">Beautiful Templates</h3>
            <p className="text-gray-600">Professional designs ready to use</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all">
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-xl font-bold mb-3">Advanced Analytics</h3>
            <p className="text-gray-600">Deep insights from your data</p>
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div className="bg-gradient-to-r from-yellow-600 to-amber-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Perfect For</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🎤</div>
              <h3 className="text-2xl font-bold mb-2">Post-Event Feedback</h3>
              <p className="text-yellow-100">Gather insights after your event</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-2xl font-bold mb-2">Registration Forms</h3>
              <p className="text-yellow-100">Collect attendee information</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-2">Speaker Ratings</h3>
              <p className="text-yellow-100">Rate sessions and speakers</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Start Collecting Feedback Today</h2>
        <p className="text-xl text-gray-600 mb-8">Free forever. No credit card required.</p>
        <button className="bg-gradient-to-r from-yellow-600 to-amber-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105">
          Create Your First Survey
        </button>
      </div>
    </div>
  );
};

export default SurveyPage;

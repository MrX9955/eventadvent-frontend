import { useContext } from 'react';
import { PageContext } from '../../context/PageContext';

const MailPage = () => {
  const { navigate } = useContext(PageContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-blue-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Mail</h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                Professional email for your events. Secure, reliable, and ad-free.
              </p>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg">
                Create Account
              </button>
            </div>
            <div className="relative animate-float">
              <div className="bg-white rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center mb-6">
                  <div className="text-4xl mr-3">📧</div>
                  <div className="flex-1">
                    <div className="h-3 bg-blue-200 rounded w-3/4 mb-2"></div>
                    <div className="h-2 bg-blue-100 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-gray-50 p-4 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                      <div className="h-2 bg-gray-300 rounded w-full mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8">
            <div className="text-6xl mb-4">🔒</div>
            <h3 className="text-2xl font-bold mb-3">Secure & Private</h3>
            <p className="text-gray-600">End-to-end encryption for all event communications</p>
          </div>
          <div className="text-center p-8">
            <div className="text-6xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-3">Lightning Fast</h3>
            <p className="text-gray-600">Send and receive emails instantly</p>
          </div>
          <div className="text-center p-8">
            <div className="text-6xl mb-4">📱</div>
            <h3 className="text-2xl font-bold mb-3">Mobile Ready</h3>
            <p className="text-gray-600">Access your emails anywhere, anytime</p>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Free</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-gray-500">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 5GB Storage</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Basic Support</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Mobile Apps</li>
              </ul>
              <button className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
                Get Started
              </button>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-xl p-8 shadow-2xl transform scale-105">
              <h3 className="text-2xl font-bold mb-4">Pro</h3>
              <div className="text-4xl font-bold mb-6">$9<span className="text-lg opacity-75">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="mr-2">✓</span> 50GB Storage</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Priority Support</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Custom Domain</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Advanced Security</li>
              </ul>
              <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MailPage;

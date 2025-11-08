import { Lock, Shield, Users, Calendar, DollarSign, TrendingUp } from 'lucide-react';

const SecurityDashboard = () => {
  return (
    <div className="relative max-w-5xl mx-auto">
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 shadow-2xl">
        <div className="bg-gray-900 rounded-xl overflow-hidden">
          {/* Browser Header */}
          <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="flex-1 bg-gray-700 rounded px-3 py-1 mx-4">
              <div className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm">https://secure.eventadventhub.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-sm">Secured</span>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Top Navigation */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h3 className="text-xl font-bold text-gray-900">Event Dashboard</h3>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Overview</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">Admin Panel</span>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">4</div>
                    <div className="text-sm text-gray-500">Active Events</div>
                  </div>
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">42</div>
                    <div className="text-sm text-gray-500">Registrations</div>
                  </div>
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">35,475</div>
                    <div className="text-sm text-gray-500">Revenue</div>
                  </div>
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">11,480</div>
                    <div className="text-sm text-gray-500">Total Attendees</div>
                  </div>
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-orange-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Chart Area */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900">Event Performance</h4>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Registration Trend</span>
                </div>
              </div>
              <div className="h-32 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-end justify-center">
                <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                  <path
                    d="M20,100 Q80,60 140,70 T260,40 T380,30"
                    stroke="#3B82F6"
                    strokeWidth="3"
                    fill="none"
                    className="drop-shadow-sm"
                  />
                  <path
                    d="M20,100 Q80,60 140,70 T260,40 T380,30 L380,120 L20,120 Z"
                    fill="url(#securityGradient)"
                    opacity="0.3"
                  />
                  <defs>
                    <linearGradient id="securityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Security Shield Overlay */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="relative">
          <div className="w-48 h-56 bg-white/20 backdrop-blur-md rounded-3xl border border-white/30 flex items-center justify-center shadow-2xl">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <div className="text-white font-bold text-lg mb-2">Secured</div>
              <div className="flex items-center justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-white rounded-full"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Security Badges */}
          <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-500/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>

          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-500/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
            <Lock className="w-8 h-8 text-white" />
          </div>

          <div className="absolute top-1/4 -right-8 w-12 h-12 bg-purple-500/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Security Features */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 text-center">
            <Lock className="w-6 h-6 text-white mx-auto mb-2" />
            <div className="text-white text-sm font-medium">End-to-End Encryption</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 text-center">
            <Shield className="w-6 h-6 text-white mx-auto mb-2" />
            <div className="text-white text-sm font-medium">GDPR Compliant</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 text-center">
            <Shield className="w-6 h-6 text-white mx-auto mb-2" />
            <div className="text-white text-sm font-medium">SOC 2 Certified</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityDashboard;

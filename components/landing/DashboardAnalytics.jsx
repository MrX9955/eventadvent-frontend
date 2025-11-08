import { DollarSign, Users, Calendar, BarChart3, PieChart, Activity } from 'lucide-react';

const DashboardAnalytics = () => {
  return (
    <div className="bg-white dark:bg-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Real-Time Event Analytics
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Track your event performance with comprehensive analytics and insights
          </p>
        </div>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Sales</p>
                <p className="text-3xl font-bold">$58,760.41</p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">Registrations</p>
                <p className="text-3xl font-bold">11,480</p>
              </div>
              <Users className="w-8 h-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">Days to Event</p>
                <p className="text-3xl font-bold">15</p>
              </div>
              <Calendar className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Registration Trend Chart */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Registration Trend</h3>
            <div className="relative h-48 bg-white dark:bg-gray-600 rounded-lg p-4">
              <svg className="w-full h-full" viewBox="0 0 300 150">
                <path
                  d="M20,120 Q60,80 100,90 T180,70 T260,50"
                  stroke="#3B82F6"
                  strokeWidth="3"
                  fill="none"
                  className="drop-shadow-sm"
                />
                <path
                  d="M20,120 Q60,80 100,90 T180,70 T260,50 L260,140 L20,140 Z"
                  fill="url(#gradient1)"
                  opacity="0.3"
                />
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute bottom-2 left-4 text-xs text-gray-500">4000 registrations this month</div>
            </div>
          </div>

          {/* Registration Distribution */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Registrations</h3>
            <div className="flex items-center justify-center h-48">
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="50"
                    stroke="#E5E7EB"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="50"
                    stroke="#3B82F6"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${(11480 / 14000) * 314} 314`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">11,480</div>
                    <div className="text-sm text-gray-500">(82%)</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">Registered</span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">11,480 (82%)</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">Attended</span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">2,520 (18%)</span>
              </div>
            </div>
          </div>

          {/* Event Statistics */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Event Statistics</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">24</div>
                  <div className="text-xs text-gray-500">Sessions</div>
                </div>
                <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">12</div>
                  <div className="text-xs text-gray-500">Speakers</div>
                </div>
                <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">4</div>
                  <div className="text-xs text-gray-500">Venues</div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center mt-4">
                <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">20</div>
                  <div className="text-xs text-gray-500">Sponsors</div>
                </div>
                <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">18</div>
                  <div className="text-xs text-gray-500">Exhibitors</div>
                </div>
                <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">8</div>
                  <div className="text-xs text-gray-500">Tracks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardAnalytics;
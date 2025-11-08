import { Calendar, Users, Monitor } from 'lucide-react';

const PhoneMockup = ({ type, activeIcon }) => {
  const renderScheduleContent = () => (
    <>
      <div className="bg-blue-600 text-white p-4">
        <h3 className="text-lg font-bold">TechConf 2024</h3>
        <p className="text-blue-100 text-sm">My Schedule</p>
      </div>
      
      <div className="p-4 space-y-4">
        <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-500">
          <div className="text-sm font-semibold text-gray-900">9:00 AM</div>
          <div className="text-sm text-gray-700">Opening Keynote</div>
          <div className="text-xs text-gray-500">Main Hall</div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-3 border-l-4 border-gray-300">
          <div className="text-sm font-semibold text-gray-900">10:30 AM</div>
          <div className="text-sm text-gray-700">AI in Healthcare</div>
          <div className="text-xs text-gray-500">Room A</div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-3 border-l-4 border-green-500">
          <div className="text-sm font-semibold text-gray-900">12:00 PM</div>
          <div className="text-sm text-gray-700">Networking Lunch</div>
          <div className="text-xs text-gray-500">Expo Hall</div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-3 border-l-4 border-purple-500">
          <div className="text-sm font-semibold text-gray-900">2:00 PM</div>
          <div className="text-sm text-gray-700">Workshop: React Best Practices</div>
          <div className="text-xs text-gray-500">Lab 1</div>
        </div>
      </div>
    </>
  );

  const renderNetworkingContent = () => (
    <>
      <div className="bg-green-600 text-white p-4">
        <h3 className="text-lg font-bold">Networking Hub</h3>
        <p className="text-green-100 text-sm">Connect with attendees</p>
      </div>
      
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-lg p-3 shadow-sm border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
              A
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">Alex Chen</div>
              <div className="text-xs text-gray-500">Senior Developer at Google</div>
            </div>
            <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs">
              Connect
            </button>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-3 shadow-sm border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
              M
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">Maria Rodriguez</div>
              <div className="text-xs text-gray-500">Product Manager at Microsoft</div>
            </div>
            <button className="bg-green-600 text-white px-3 py-1 rounded text-xs">
              Connected
            </button>
          </div>
        </div>
        
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">47</div>
            <div className="text-xs text-blue-600">New connections today</div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="w-64 h-[520px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
      <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
        {/* Status Bar */}
        <div className="bg-gray-900 h-8 flex items-center justify-between px-6 text-white text-xs">
          <span>9:41</span>
          <div className="flex space-x-1">
            <div className="w-4 h-2 bg-white rounded-sm"></div>
            <div className="w-1 h-2 bg-white rounded-sm"></div>
            <div className="w-6 h-2 bg-white rounded-sm"></div>
          </div>
        </div>
        
        {/* Content */}
        {type === 'schedule' ? renderScheduleContent() : renderNetworkingContent()}
        
        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2">
          <div className="flex justify-around">
            <div className="flex flex-col items-center">
              <Calendar className={`w-5 h-5 ${activeIcon === 'schedule' ? 'text-blue-600' : 'text-gray-400'}`} />
              <span className={`text-xs ${activeIcon === 'schedule' ? 'text-blue-600' : 'text-gray-400'}`}>Schedule</span>
            </div>
            <div className="flex flex-col items-center">
              <Users className={`w-5 h-5 ${activeIcon === 'network' ? 'text-green-600' : 'text-gray-400'}`} />
              <span className={`text-xs ${activeIcon === 'network' ? 'text-green-600' : 'text-gray-400'}`}>Network</span>
            </div>
            <div className="flex flex-col items-center">
              <Monitor className="w-5 h-5 text-gray-400" />
              <span className="text-xs text-gray-400">Map</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;

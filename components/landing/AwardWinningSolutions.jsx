import { useRef } from 'react';

const AwardWinningSolutions = () => {
  const awardsRef = useRef(null);

  return (
    <div className="bg-white dark:bg-gray-900 py-20">
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Outside Text */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted By People, Awarded By The Industry
          </h2>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-10 w-32 h-32 border border-white/20 rounded-full"></div>
            <div className="absolute bottom-10 left-10 w-24 h-24 border border-white/20 rounded-full"></div>
            <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-white/20 rounded-full"></div>
          </div>

          <div className="relative z-10">
            {/* Centered Title */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Award-winning event solutions.
              </h2>
            </div>

            {/* Awards with LED Scroll */}
            <div ref={awardsRef} className="flex justify-center">
              <div className="overflow-hidden">
                <div className="animate-[scroll_15s_linear_infinite] flex gap-6">
                  {/* Award 1 - Event Technology */}
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center min-w-[160px] flex-shrink-0 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="text-xs font-semibold mb-1 text-blue-200">EVENTEX AWARDS</div>
                      <div className="text-sm font-bold mb-1">Best Event Technology</div>
                      <div className="text-xs text-blue-200">2023</div>
                    </div>
                  </div>

                  {/* Award 2 - Virtual Event Platform */}
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center min-w-[160px] flex-shrink-0 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="text-xs font-semibold mb-1 text-blue-200">EVENTEX AWARDS</div>
                      <div className="text-sm font-bold mb-1">Virtual Event Platform</div>
                      <div className="text-xs text-blue-200">2023</div>
                    </div>
                  </div>

                  {/* Award 3 - Conference Technology */}
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center min-w-[160px] flex-shrink-0 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="text-xs font-semibold mb-1 text-blue-200">EVENTEX AWARDS</div>
                      <div className="text-sm font-bold mb-1">Conference Technology</div>
                      <div className="text-xs text-blue-200">2024</div>
                    </div>
                  </div>

                  {/* Duplicate awards for seamless loop */}
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center min-w-[160px] flex-shrink-0 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="text-xs font-semibold mb-1 text-blue-200">EVENTEX AWARDS</div>
                      <div className="text-sm font-bold mb-1">Best Event Technology</div>
                      <div className="text-xs text-blue-200">2023</div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center min-w-[160px] flex-shrink-0 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="text-xs font-semibold mb-1 text-blue-200">EVENTEX AWARDS</div>
                      <div className="text-sm font-bold mb-1">Virtual Event Platform</div>
                      <div className="text-xs text-blue-200">2023</div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center min-w-[160px] flex-shrink-0 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="text-xs font-semibold mb-1 text-blue-200">EVENTEX AWARDS</div>
                      <div className="text-sm font-bold mb-1">Conference Technology</div>
                      <div className="text-xs text-blue-200">2024</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pause Button */}
            <div className="absolute bottom-6 right-6">
              <button className="w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwardWinningSolutions;
import { useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';

const EventTypeCard = ({ type, title, description, videoSrc, bgColor, onExploreMore }) => {
  const videoRef = useRef(null);

  const handleVideoClick = (buttonElement) => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
        buttonElement.style.opacity = '0';
      } else {
        video.pause();
        buttonElement.style.opacity = '1';
      }
    }
  };

  return (
    <div className={`${bgColor} rounded-2xl p-8 text-white relative overflow-hidden`}>
      <div className="relative z-10">
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className={`${type === 'inPerson' ? 'text-blue-100' : type === 'virtual' ? 'text-orange-100' : 'text-purple-100'} mb-6`}>
          {description}
        </p>
        
        <button 
          onClick={onExploreMore}
          className="flex items-center text-white hover:opacity-80 transition-opacity mb-8"
        >
          <span className="mr-2 font-medium">Explore more</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Event Video */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          <div className="aspect-video bg-black rounded-lg mb-4 relative overflow-hidden group">
            <video 
              ref={videoRef}
              className="w-full h-full object-cover"
              loop
              muted
              playsInline
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
            <div className={`absolute inset-0 bg-gradient-to-t ${
              type === 'inPerson' ? 'from-blue-900/50' : 
              type === 'virtual' ? 'from-orange-900/50' : 
              'from-purple-900/50'
            } to-transparent pointer-events-none`}></div>
            <button 
              onClick={(e) => handleVideoClick(e.currentTarget)}
              className="absolute inset-0 flex items-center justify-center transition-opacity hover:bg-black/20"
            >
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                <Play className={`w-8 h-8 ${
                  type === 'inPerson' ? 'text-blue-600' : 
                  type === 'virtual' ? 'text-orange-600' : 
                  'text-purple-600'
                } ml-1`} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventTypeCard;

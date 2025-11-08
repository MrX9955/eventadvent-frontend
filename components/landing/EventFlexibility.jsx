import { useState } from 'react';
import Modal from '../common/Modal';
import EventTypeCard from './event-flexibility/EventTypeCard';
import EventTypeModal from './event-flexibility/EventTypeModal';
import video1 from '../../assets/videos/1.mp4';
import video2 from '../../assets/videos/2.mp4';
import video3 from '../../assets/videos/3.mp4';

const EventFlexibility = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedType] = useState(null);

  const openModal = (type) => {
    setSelectedType(type);
    setShowModal(true);
  };

  const eventTypes = [
    {
      type: 'inPerson',
      title: 'In person',
      description: 'Real connections, right at your venue',
      videoSrc: video1,
      bgColor: 'bg-gradient-to-br from-blue-600 to-blue-700'
    },
    {
      type: 'virtual',
      title: 'Virtual',
      description: 'Your screen, your stage',
      videoSrc: video2,
      bgColor: 'bg-gradient-to-br from-orange-500 to-orange-600'
    },
    {
      type: 'hybrid',
      title: 'Hybrid',
      description: 'Onsite impact meets virtual comfort',
      videoSrc: video3,
      bgColor: 'bg-gradient-to-br from-purple-500 to-purple-600'
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            All The Flexibility Your Events Need
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {eventTypes.map((event) => (
            <EventTypeCard
              key={event.type}
              type={event.type}
              title={event.title}
              description={event.description}
              videoSrc={event.videoSrc}
              bgColor={event.bgColor}
              onExploreMore={() => openModal(event.type)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        title={selectedType ? EventTypeModal({ type: selectedType }).props.children[0].props.children : ''} 
        size="md"
      >
        {selectedType && (
          <>
            <EventTypeModal type={selectedType} />
            <button
              onClick={() => setShowModal(false)}
              className="w-full mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Got it
            </button>
          </>
        )}
      </Modal>
    </div>
  );
};

export default EventFlexibility;
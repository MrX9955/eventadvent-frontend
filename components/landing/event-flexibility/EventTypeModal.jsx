const EventTypeModal = ({ type }) => {
  const content = {
    inPerson: {
      title: 'In-Person Events',
      description: 'Create memorable face-to-face experiences with our comprehensive in-person event management tools.',
      features: [
        'Venue management and floor planning',
        'On-site check-in and badge printing',
        'Real-time attendee tracking',
        'Interactive event maps',
        'Networking facilitation tools',
        'Live polling and Q&A sessions'
      ]
    },
    virtual: {
      title: 'Virtual Events',
      description: 'Host engaging online events that connect audiences from anywhere in the world.',
      features: [
        'HD video streaming and webinar hosting',
        'Virtual breakout rooms',
        'Screen sharing and presentations',
        'Live chat and messaging',
        'Virtual exhibition halls',
        'Recording and on-demand playback'
      ]
    },
    hybrid: {
      title: 'Hybrid Events',
      description: 'Combine the best of both worlds with seamless hybrid event experiences.',
      features: [
        'Unified platform for in-person and virtual attendees',
        'Synchronized content delivery',
        'Cross-platform networking',
        'Integrated analytics for all attendees',
        'Flexible participation options',
        'Consistent branding across all touchpoints'
      ]
    }
  };

  const modalContent = content[type];

  return (
    <div className="space-y-4">
      <p className="text-gray-600 dark:text-gray-400">{modalContent.description}</p>
      <div>
        <h4 className="font-semibold mb-3">Key Features:</h4>
        <ul className="space-y-2">
          {modalContent.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default EventTypeModal;

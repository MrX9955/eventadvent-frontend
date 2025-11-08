const VideoModal = () => {
  return (
    <div className="space-y-4">
      <div className="aspect-video bg-black rounded-lg overflow-hidden">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="EventAdventHub Overview"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
      </div>
      <div className="text-center">
        <h4 className="font-semibold text-lg mb-2">See EventAdventHub in Action</h4>
        <p className="text-gray-600 dark:text-gray-400">
          Discover how our platform helps you create unforgettable event experiences.
        </p>
      </div>
    </div>
  );
};

export default VideoModal;

import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { DataContext } from '../../context/DataContext';
import EventCard from '../../components/common/EventCard';
import { Calendar } from 'lucide-react';

export default function ParticipantDashboard() {
  const { currentUser } = useContext(AuthContext);
  const { events, registrations, loading, refreshEvents } = useContext(DataContext);
  const [filter, setFilter] = useState('all');
  
  useEffect(() => {
    refreshEvents();
  }, []);

  // Get only events that the user has registered for
  const registeredEventIds = registrations
    .filter(reg => reg.user === currentUser._id || reg.user?._id === currentUser._id)
    .map(reg => reg.event?._id || reg.event);

  const registeredEvents = events.filter(e => 
    registeredEventIds.includes(e._id) && e.status === 'published'
  );

  const filteredEvents = registeredEvents.filter(e => {
    if (filter === 'all') return true;
    return e.category === filter;
  });

  const categories = ['all', 'workshop', 'seminar', 'hackathon', 'cultural', 'conference', 'webinar'];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Registered Events</h1>
      
      {/* Category Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg transition ${
              filter === cat
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading events...</p>
        </div>
      ) : registeredEvents.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700">
          <div className="mb-4">
            <Calendar className="w-16 h-16 mx-auto text-gray-400" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-semibold mb-2">No Registered Events</p>
          <p className="text-gray-500 dark:text-gray-500 text-sm mb-4">You haven&apos;t registered for any events yet.</p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">Browse available events and register to see them here.</p>
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400 text-lg">No events found in this category.</p>
          <button
            onClick={() => setFilter('all')}
            className="mt-4 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold"
          >
            Show All
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

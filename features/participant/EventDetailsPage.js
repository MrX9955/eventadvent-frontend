import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { DataContext } from '../../context/DataContext';
import { PageContext } from '../../context/PageContext';
import { useNavigationGuard } from '../../context/PageContext';
import { eventsAPI } from '../../services/api';
import { Calendar, ArrowLeft, MapPin, Users, Clock } from 'lucide-react';

export default function EventDetailsPage() {
  const { currentUser } = useContext(AuthContext);
  const { registrations, registerForEvent } = useContext(DataContext);
  const { eventId } = useContext(PageContext);
  const navigate = useNavigationGuard();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  
  useEffect(() => {
    loadEvent();
  }, [eventId]);

  const loadEvent = async () => {
    try {
      const response = await eventsAPI.getById(eventId);
      setEvent(response.data);
    } catch (error) {
      console.error('Error loading event:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const isRegistered = registrations.some(
    (reg) => reg.event?._id === eventId || reg.event === eventId
  );

  const handleRegister = async () => {
    setRegistering(true);
    const result = await registerForEvent(eventId);
    setRegistering(false);
    if (result.success) {
      navigate('my-registrations');
    }
  };
  
  if (loading) {
    return <div className="text-center py-12">Loading event...</div>;
  }

  if (!event) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Event not found</h1>
        <button
          onClick={() => navigate('participant-dashboard')}
          className="mt-4 py-2 px-4 rounded-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <ArrowLeft className="w-4 h-4 inline-block mr-2" />
          Back to Events
        </button>
      </div>
    );
  }
  
  const eventDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('participant-dashboard')}
        className="mb-6 flex items-center text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Events
      </button>
      
      <div className="bg-white dark:bg-gray-950 rounded-lg shadow-xl overflow-hidden border dark:border-gray-800">
        {event.banner && (
          <img src={event.banner} alt={event.title} className="w-full h-64 object-cover" />
        )}
        {!event.banner && (
          <div className="h-64 bg-indigo-500 dark:bg-indigo-800 flex items-center justify-center">
            <Calendar className="w-24 h-24 text-white opacity-50" />
          </div>
        )}
        
        <div className="p-8 md:p-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
              {event.category}
            </span>
            {event.tags && event.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                {tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-4xl font-bold mt-2">{event.title}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mt-4">{event.description}</p>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border dark:border-gray-700">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                <Calendar className="w-4 h-4" />
                <p className="text-sm font-medium">Date & Time</p>
              </div>
              <p className="text-lg font-semibold">
                {eventDate.toLocaleDateString('en-US', { dateStyle: 'full' })}
              </p>
              <p className="text-sm text-gray-600">
                {eventDate.toLocaleTimeString('en-US', { timeStyle: 'short' })} - {endDate.toLocaleTimeString('en-US', { timeStyle: 'short' })}
              </p>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border dark:border-gray-700">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                <MapPin className="w-4 h-4" />
                <p className="text-sm font-medium">Venue</p>
              </div>
              <p className="text-lg font-semibold">
                {event.venue?.type === 'virtual' ? 'Virtual Event' : event.venue?.location}
              </p>
              {event.venue?.city && (
                <p className="text-sm text-gray-600">{event.venue.city}, {event.venue.state}</p>
              )}
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border dark:border-gray-700">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                <Users className="w-4 h-4" />
                <p className="text-sm font-medium">Capacity</p>
              </div>
              <p className="text-lg font-semibold">
                {event.registrationCount || 0} / {event.capacity} registered
              </p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border dark:border-gray-700">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-1">
                <Clock className="w-4 h-4" />
                <p className="text-sm font-medium">Registration Deadline</p>
              </div>
              <p className="text-lg font-semibold">
                {new Date(event.registrationDeadline).toLocaleDateString()}
              </p>
            </div>
          </div>

          {event.organizer && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-gray-600">Organized by</p>
              <p className="text-lg font-semibold">{event.organizer.name}</p>
              {event.organizer.organization && (
                <p className="text-sm text-gray-600">{event.organizer.organization}</p>
              )}
            </div>
          )}

          <div className="mt-8 text-center">
            <div className={`inline-block p-4 rounded-lg ${
              event.isPaid
                ? 'bg-blue-100 dark:bg-blue-900'
                : 'bg-green-100 dark:bg-green-900'
            }`}>
              <p className="text-2xl font-bold">
                {event.isPaid 
                  ? <span className="text-blue-800 dark:text-blue-200">Price: ₹{event.price}</span>
                  : <span className="text-green-800 dark:text-green-200">This event is Free</span>
                }
              </p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            {isRegistered ? (
              <button
                className="w-full md:w-auto py-3 px-8 rounded-lg font-medium text-gray-500 bg-gray-200 dark:bg-gray-800 dark:text-gray-400"
                disabled
              >
                ✓ You are registered for this event
              </button>
            ) : (
              <button
                onClick={handleRegister}
                disabled={registering || event.registrationCount >= event.capacity}
                className="w-full md:w-auto py-3 px-8 rounded-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors disabled:bg-gray-400"
              >
                {registering ? 'Registering...' : 
                 event.registrationCount >= event.capacity ? 'Event Full' :
                 event.isPaid ? `Pay & Register (₹${event.price})` : 'Register for this Event'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

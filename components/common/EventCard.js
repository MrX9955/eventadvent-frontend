import React, { useContext } from 'react';
import { PageContext } from '../../context/PageContext';
import { Calendar } from 'lucide-react';

export default function EventCard({ event }) {
  const { navigate } = useContext(PageContext);
  const eventDate = new Date(event.date);
  
  return (
    <div className="bg-white dark:bg-gray-950 rounded-lg shadow-lg overflow-hidden border dark:border-gray-800 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="h-48 bg-indigo-500 dark:bg-indigo-800 flex items-center justify-center">
        <Calendar className="w-16 h-16 text-white opacity-50" />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{event.category}</p>
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${
            event.isPaid
              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
              : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
          }`}>
            {event.isPaid ? `₹${event.price}` : 'Free'}
          </span>
        </div>
        <h3 className="text-xl font-bold mt-2 truncate">{event.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 flex-1">
          {event.description.substring(0, 100)}...
        </p>
        <p className="text-sm font-medium mt-4">
          <Calendar className="w-4 h-4 inline-block mr-2" />
          {eventDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        <button
          onClick={() => navigate('event-details', { eventId: event.id })}
          className="w-full mt-6 py-2 px-4 rounded-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
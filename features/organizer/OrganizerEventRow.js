import React, { useContext } from 'react';
import { DataContext } from '../../context/DataContext';
import { useNavigationGuard } from '../../context/PageContext';

export default function OrganizerEventRow({ event }) {
  const { registrations } = useContext(DataContext);
  const navigate = useNavigationGuard();
  
  const eventRegistrations = registrations.filter(r => r.eventId === event.id).length;
  
  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
      <td className="px-6 py-4 whitespace-nowrap">
        <p className="font-medium">{event.title}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{event.category}</p>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        {event.isApproved ? (
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
            Approved
          </span>
        ) : (
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200">
            Pending
          </span>
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">{eventRegistrations}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <button
          onClick={() => navigate('manage-participants', { eventId: event.id })}
          className="text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Manage
        </button>
      </td>
    </tr>
  );
}   
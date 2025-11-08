import React, { useContext } from 'react';
import { DataContext } from '../../context/DataContext';

export default function ManageEventsPage() {
  const { users, events, dataActions } = useContext(DataContext);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Manage Events</h1>
      <div className="bg-white dark:bg-gray-950 rounded-lg shadow overflow-hidden border dark:border-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Event</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Organizer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {events.map(event => {
                const organizer = users.find(u => u.id === event.organizerId);
                return (
                  <tr key={event.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="font-medium">{event.title}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{event.category}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{organizer?.name || 'N/A'}</td>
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
                    <td className="px-6 py-4 whitespace-nowrap">
                      {event.isApproved ? (
                        <button
                          onClick={() => dataActions.approveEvent(event.id, false)}
                          className="py-1 px-3 rounded-lg font-medium text-white bg-red-600 hover:bg-red-700 text-sm"
                        >
                          Unlist
                        </button>
                      ) : (
                        <button
                          onClick={() => dataActions.approveEvent(event.id, true)}
                          className="py-1 px-3 rounded-lg font-medium text-white bg-green-600 hover:bg-green-700 text-sm"
                        >
                          Approve
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
import React, { useContext } from 'react';
import { DataContext } from '../../context/DataContext';
import { PageContext } from '../../context/PageContext';

export default function ManageParticipantsPage() {
  const { users, events, registrations, dataActions } = useContext(DataContext);
  const { eventId } = useContext(PageContext);

  const event = events.find(e => e.id === eventId);
  const eventRegistrations = registrations.filter(r => r.eventId === eventId);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Manage Participants</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">{event.title}</p>
      
      <div className="bg-white dark:bg-gray-950 rounded-lg shadow overflow-hidden border dark:border-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Participant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">QR Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {eventRegistrations.map(reg => {
                const user = users.find(u => u.id === reg.userId);
                return (
                  <tr key={reg.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-xs">{reg.qrCode}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {reg.checkIn ? (
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                          Checked In
                        </span>
                      ) : (
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                          Not Checked In
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {!reg.checkIn && (
                        <button
                          onClick={() => dataActions.checkInParticipant(reg.id)}
                          className="py-1 px-3 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700 text-sm"
                        >
                          Check In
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
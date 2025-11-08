import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { DataContext } from '../../context/DataContext';
import { useNavigationGuard } from '../../context/PageContext';
import StatCard from '../../components/common/StatCard';
import OrganizerEventRow from './OrganizerEventRow';
import { Calendar, Users, Check, Plus } from 'lucide-react';

export default function OrganizerDashboard() {
  const { currentUser } = useContext(AuthContext);
  const { events, registrations } = useContext(DataContext);
  const navigate = useNavigationGuard();
  
  const myEvents = events.filter(e => e.organizerId === currentUser.id);
  const totalRegistrations = registrations.filter(reg => 
    myEvents.some(e => e.id === reg.eventId)
  ).length;
  
  const totalCheckedIn = registrations.filter(reg =>
    myEvents.some(e => e.id === reg.eventId) && reg.checkIn
  ).length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Organizer Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="My Events" value={myEvents.length} icon={Calendar} />
        <StatCard title="Total Registrations" value={totalRegistrations} icon={Users} />
        <StatCard title="Total Check-ins" value={totalCheckedIn} icon={Check} />
      </div>
      
      <div className="bg-white dark:bg-gray-950 rounded-lg shadow overflow-hidden border dark:border-gray-800">
        <div className="p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold">My Events</h2>
          <button
            onClick={() => navigate('create-event')}
            className="py-2 px-4 rounded-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="w-4 h-4 inline-block mr-2" />
            Create Event
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Event</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Registrations</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {myEvents.map(event => (
                <OrganizerEventRow key={event.id} event={event} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
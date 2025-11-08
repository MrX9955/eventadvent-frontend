import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigationGuard } from '../../context/PageContext';
import UserProfileDropdown from './UserProfileDropdown';
import { Calendar, BarChart2, Plus, QrCode, Edit, Users } from 'lucide-react';

export default function Sidebar() {
  const { currentUser } = useContext(AuthContext);
  const guardedNavigate = useNavigationGuard();

  const navItems = {
    participant: [
      { name: 'Browse Events', icon: Calendar, page: 'participant-dashboard' },
      { name: 'My Registrations', icon: QrCode, page: 'my-registrations' },
    ],
    organizer: [
      { name: 'Dashboard', icon: BarChart2, page: 'organizer-dashboard' },
      { name: 'Create Event', icon: Plus, page: 'create-event' },
    ],
    admin: [
      { name: 'Admin Dashboard', icon: BarChart2, page: 'admin-dashboard' },
      { name: 'Manage Events', icon: Edit, page: 'manage-events' },
      { name: 'Manage Users', icon: Users, page: 'manage-users' },
      { name: '---', divider: true },
      { name: 'View as Participant', icon: Calendar, page: 'participant-dashboard' },
      { name: 'View as Organizer', icon: Plus, page: 'organizer-dashboard' },
    ],
  };

  // Strictly get navigation based on user's actual role
  const userRole = currentUser.role || (currentUser.isAdmin ? 'admin' : 'participant');
  const currentNav = navItems[userRole] || navItems['participant'];

  return (
    <aside className="w-64 fixed left-0 top-0 h-full bg-white dark:bg-gray-950 shadow-lg z-20 hidden lg:flex flex-col border-r dark:border-gray-800">
      <div className="p-6 flex items-center gap-2">
        <img src="/src/assets/images/logos/EventAdventHub.png" alt="EventAdventHub" className="w-12 h-12 object-contain" />
        <h1 className="text-xl font-bold text-indigo-600 dark:text-white">EventAdventHub</h1>
      </div>
      <nav className="mt-8 flex-1 flex flex-col justify-between">
        <ul className="space-y-2 px-4">
          {currentNav.map((item, index) => (
            item.divider ? (
              <li key={index} className="border-t border-gray-200 dark:border-gray-700 my-2"></li>
            ) : (
              <li key={item.name}>
                <button
                  onClick={() => guardedNavigate(item.page)}
                  className="flex items-center w-full px-4 py-3 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  <span className="font-medium">{item.name}</span>
                </button>
              </li>
            )
          ))}
        </ul>
        
        <div className="px-2">
          <UserProfileDropdown direction="up" />
        </div>
      </nav>
    </aside>
  );
}
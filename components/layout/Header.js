import React, { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import UserProfileDropdown from './UserProfileDropdown';
import { Sun, Moon, Bell, List } from 'lucide-react';

export default function Header() {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="h-20 bg-white dark:bg-gray-950 shadow z-10 sticky top-0 border-b dark:border-gray-800">
      <div className="max-w-full mx-auto px-6 h-full flex items-center justify-between lg:justify-end">
        {/* Mobile menu button (placeholder) */}
        <button className="lg:hidden text-gray-700 dark:text-gray-300">
          <List className="w-6 h-6" />
        </button>
        
        <div className="flex items-center gap-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          {/* Notification Bell (placeholder) */}
          <button className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>
          
          {/* User profile button (visible on desktop) */}
          <div className="hidden lg:block">
              <UserProfileDropdown direction="down" />
          </div>
        </div>
      </div>
    </header>
  );
}
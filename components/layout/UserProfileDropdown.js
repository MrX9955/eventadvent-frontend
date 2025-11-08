import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { User, Settings, LogOut } from 'lucide-react';

export default function UserProfileDropdown({ direction = "down" }) {
  const { currentUser, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  if (!currentUser) return null;
  
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const handleLogout = () => {
    setIsOpen(false);
    logout();
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <div className="w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center font-bold">
          {getInitials(currentUser.name)}
        </div>
        <div className="text-left hidden lg:block">
          <p className="font-semibold text-sm truncate max-w-xs">{currentUser.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs">
            {currentUser.role ? currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1) : 'User'}
          </p>
        </div>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          ></div>
          <div className={`absolute py-2 bg-white dark:bg-gray-950 rounded-md shadow-lg border dark:border-gray-800 w-56 z-50 ${
              direction === 'up'
                ? 'bottom-full mb-2 left-0'
                : 'top-full mt-2 right-0'
            }`}
          >
            <div className="px-4 py-2 border-b dark:border-gray-700">
              <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{currentUser.email}</p>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <User className="w-4 h-4 mr-2" />
              Profile
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </button>
            
            <div className="border-t dark:border-gray-700 my-2"></div>
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
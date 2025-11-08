import React, { useContext } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import NotificationContainer from './NotificationContainer';
import { NotificationContext } from '../../context/NotificationContext';
import { ThemeContext } from '../../context/ThemeContext';

export default function Layout({ children }) {
  const { notifications, setNotifications } = useContext(NotificationContext);
  const { isDarkMode } = useContext(ThemeContext);

  return (
    <div className={`flex min-h-screen w-full ${isDarkMode ? 'dark' : ''}`}>
      <NotificationContainer notifications={notifications} setNotifications={setNotifications} />
      <Sidebar />
      <div className="flex-1 flex flex-col w-full">
        <Header />
        <main className="flex-1 p-6 lg:p-10 bg-gray-100 dark:bg-gray-900 lg:ml-64">
          {children}
        </main>
      </div>
    </div>
  );
}
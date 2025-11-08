import React from 'react';
import Notification from '../common/Notification';

export default function NotificationContainer({ notifications, setNotifications }) {
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="fixed top-6 right-6 z-50 w-full max-w-sm">
      {notifications.map(n => (
        <Notification key={n.id} {...n} onDismiss={() => removeNotification(n.id)} />
      ))}
    </div>
  );
}
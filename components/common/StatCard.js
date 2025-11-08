import React from 'react';

export default function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-950 rounded-lg shadow border dark:border-gray-800 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300">
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
}
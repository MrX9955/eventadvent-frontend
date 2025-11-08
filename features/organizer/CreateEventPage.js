import React, { useState, useContext } from 'react';
import { DataContext } from '../../context/DataContext';
import { useNavigationGuard } from '../../context/PageContext';

export default function CreateEventPage() {
  const { dataActions } = useContext(DataContext);
  const navigate = useNavigationGuard();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('Workshop');
  const [isPaid, setIsPaid] = useState(false);
  const [price, setPrice] = useState(0);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    dataActions.createEvent({ 
      title, 
      description, 
      date, 
      category, 
      isPaid, 
      price: isPaid ? Number(price) : null 
    });
    navigate('organizer-dashboard');
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create a New Event</h1>
      <form
        onSubmit={handleSubmit}
        className="p-8 bg-white dark:bg-gray-950 rounded-lg shadow space-y-6 border dark:border-gray-800"
      >
        <div>
          <label className="block text-sm font-medium">Event Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            rows="4"
            required
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium">Date & Time</label>
            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option>Workshop</option>
              <option>Seminar</option>
              <option>Hackathon</option>
              <option>Cultural Fest</option>
              <option>Technology</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center pt-6">
            <input
              type="checkbox"
              id="isPaid"
              checked={isPaid}
              onChange={(e) => setIsPaid(e.target.checked)}
              className="h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
            />
            <label htmlFor="isPaid" className="ml-3 block text-sm font-medium">
              This is a paid event
            </label>
          </div>
          
          {isPaid && (
            <div>
              <label className="block text-sm font-medium">Price (in ₹)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                required
                min="0"
              />
            </div>
          )}
        </div>
        
        <div className="text-right">
          <button
            type="submit"
            className="py-2 px-6 rounded-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Submit for Approval
          </button>
        </div>
      </form>
    </div>
  );
}
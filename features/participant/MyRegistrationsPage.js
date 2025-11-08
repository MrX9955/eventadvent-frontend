import React, { useContext, useEffect, useState } from 'react';
import { DataContext } from '../../context/DataContext';
import QRTicket from '../../components/common/QRTicket';
import FeedbackForm from '../../components/common/FeedbackForm';

export default function MyRegistrationsPage() {
  const { registrations, refreshRegistrations } = useContext(DataContext);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [showFeedback, setShowFeedback] = useState(null);

  useEffect(() => {
    refreshRegistrations();
  }, []);

  const handleFeedbackSuccess = () => {
    setShowFeedback(null);
    alert('Thank you for your feedback!');
  };

  if (!registrations || registrations.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-4">My Registrations</h1>
        <p className="text-gray-600">You haven't registered for any events yet.</p>
      </div>
    );
  }

  if (selectedRegistration) {
    return (
      <div>
        <button
          onClick={() => setSelectedRegistration(null)}
          className="mb-4 text-blue-600 hover:text-blue-700 font-semibold"
        >
          ← Back to Registrations
        </button>
        <QRTicket
          registration={selectedRegistration}
          event={selectedRegistration.event}
        />
      </div>
    );
  }

  if (showFeedback) {
    return (
      <div>
        <button
          onClick={() => setShowFeedback(null)}
          className="mb-4 text-blue-600 hover:text-blue-700 font-semibold"
        >
          ← Back to Registrations
        </button>
        <FeedbackForm
          event={showFeedback.event}
          onSuccess={handleFeedbackSuccess}
        />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Registrations</h1>
      
      <div className="space-y-4">
        {registrations.map((reg) => (
          <div key={reg._id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800">
                  {reg.event?.title || 'Event'}
                </h3>
                <p className="text-gray-600 mt-1">
                  {reg.event?.startDate && new Date(reg.event.startDate).toLocaleDateString()} at{' '}
                  {reg.event?.startDate && new Date(reg.event.startDate).toLocaleTimeString()}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Ticket: <span className="font-mono font-semibold">{reg.ticketNumber}</span>
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    reg.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                    reg.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {reg.status?.toUpperCase()}
                  </span>
                  {reg.isAttended && (
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
                      ✓ ATTENDED
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setSelectedRegistration(reg)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Ticket
                </button>
                
                {reg.isAttended && (
                  <button
                    onClick={() => setShowFeedback(reg)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    Give Feedback
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

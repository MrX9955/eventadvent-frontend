import React from 'react';

export default function QRTicket({ registration, event }) {
  if (!registration) return null;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Event Ticket</h2>
        <p className="text-gray-600">{event?.title || 'Event'}</p>
      </div>

      {/* QR Code */}
      <div className="flex justify-center mb-4">
        {registration.qrCode ? (
          <img 
            src={registration.qrCode} 
            alt="QR Code Ticket" 
            className="w-64 h-64 border-4 border-gray-200 rounded-lg"
          />
        ) : (
          <div className="w-64 h-64 bg-gray-100 flex items-center justify-center rounded-lg">
            <p className="text-gray-500">QR Code Not Available</p>
          </div>
        )}
      </div>

      {/* Ticket Details */}
      <div className="border-t border-gray-200 pt-4 space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Ticket Number:</span>
          <span className="font-mono font-bold">{registration.ticketNumber}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-600">Status:</span>
          <span className={`font-semibold ${
            registration.status === 'confirmed' ? 'text-green-600' : 'text-yellow-600'
          }`}>
            {registration.status?.toUpperCase()}
          </span>
        </div>

        {registration.isAttended && (
          <div className="flex justify-between">
            <span className="text-gray-600">Check-in Time:</span>
            <span className="font-semibold text-green-600">
              {new Date(registration.checkInTime).toLocaleString()}
            </span>
          </div>
        )}

        {event && (
          <>
            <div className="flex justify-between">
              <span className="text-gray-600">Date:</span>
              <span className="font-semibold">
                {new Date(event.startDate).toLocaleDateString()}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Time:</span>
              <span className="font-semibold">
                {new Date(event.startDate).toLocaleTimeString()}
              </span>
            </div>

            {event.venue && (
              <div className="flex justify-between">
                <span className="text-gray-600">Venue:</span>
                <span className="font-semibold">
                  {event.venue.location || event.venue.virtualLink}
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          📱 Show this QR code at the event entrance for check-in
        </p>
      </div>

      {/* Download Button */}
      <button
        onClick={() => {
          const link = document.createElement('a');
          link.href = registration.qrCode;
          link.download = `ticket-${registration.ticketNumber}.png`;
          link.click();
        }}
        className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
      >
        Download Ticket
      </button>
    </div>
  );
}

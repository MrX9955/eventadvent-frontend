import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { CheckCircle, Info } from 'lucide-react';

export default function TicketCard({ registration, event }) {
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  useEffect(() => {
    QRCode.toDataURL(registration.qrCode, { width: 300 })
      .then(url => setQrCodeUrl(url))
      .catch(err => console.error(err));
  }, [registration.qrCode]);

  const eventDate = new Date(event.date);

  return (
    <div className="bg-white dark:bg-gray-950 rounded-lg shadow-lg overflow-hidden border dark:border-gray-800 flex flex-col md:flex-row">
      <div className="p-6 md:p-8 flex-1">
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{event.category}</p>
        <h2 className="text-2xl font-bold mt-2">{event.title}</h2>
        <p className="text-lg font-medium mt-4">
          {eventDate.toLocaleDateString('en-US', { dateStyle: 'full' })}
        </p>
        <p className="text-gray-500 dark:text-gray-400">
          {eventDate.toLocaleTimeString('en-US', { timeStyle: 'short' })}
        </p>
        <div className={`mt-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
          registration.checkIn
            ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
        }`}>
          {registration.checkIn ? <CheckCircle className="w-4 h-4 mr-2" /> : <Info className="w-4 h-4 mr-2" />}
          {registration.checkIn ? 'Checked In' : 'Not Checked In'}
        </div>
      </div>
      <div className="p-6 bg-gray-50 dark:bg-gray-800 flex flex-col items-center justify-center md:w-64 border-l dark:border-gray-700">
        {qrCodeUrl ? (
          <img src={qrCodeUrl} alt="QR Code" className="w-40 h-40 rounded-lg" />
        ) : (
          <div className="w-40 h-40 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <p className="text-xs">Loading QR...</p>
          </div>
        )}
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-mono">{registration.qrCode}</p>
      </div>
    </div>
  );
}
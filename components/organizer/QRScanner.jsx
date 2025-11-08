import React, { useState } from 'react';
import { registrationsAPI } from '../../services/api';

export default function QRScanner({ onCheckInSuccess }) {
  const [ticketNumber, setTicketNumber] = useState('');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCheckIn = async (e) => {
    e.preventDefault();
    if (!ticketNumber.trim()) return;

    setScanning(true);
    setError('');
    setResult(null);

    try {
      const response = await registrationsAPI.checkIn(ticketNumber.trim());
      setResult({
        success: true,
        message: response.message,
        data: response.data,
      });
      setTicketNumber('');
      if (onCheckInSuccess) onCheckInSuccess(response.data);
    } catch (err) {
      setError(err.message);
      setResult({ success: false });
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Participant Check-in</h2>
      
      <form onSubmit={handleCheckIn} className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Enter Ticket Number
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={ticketNumber}
            onChange={(e) => setTicketNumber(e.target.value)}
            placeholder="TKT-XXX-XXX"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={scanning || !ticketNumber.trim()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {scanning ? 'Checking...' : 'Check In'}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 mb-4">
          <p className="font-semibold">❌ Error</p>
          <p>{error}</p>
        </div>
      )}

      {result && result.success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
          <p className="font-semibold">✅ Check-in Successful!</p>
          {result.data && (
            <div className="mt-2 text-sm">
              <p><strong>Participant:</strong> {result.data.participant?.name}</p>
              <p><strong>Email:</strong> {result.data.participant?.email}</p>
              <p><strong>Time:</strong> {new Date(result.data.checkInTime).toLocaleString()}</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          💡 <strong>Tip:</strong> Scan the QR code from the participant's ticket or manually enter the ticket number shown on their e-ticket.
        </p>
      </div>
    </div>
  );
}

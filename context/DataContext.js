import { useState, createContext, useContext, useEffect } from 'react';
import { eventsAPI, registrationsAPI, adminAPI } from '../services/api';
import { NotificationContext } from './NotificationContext.js';
import { AuthContext } from './AuthContext.js';

export const DataContext = createContext();

export const useData = (currentUser) => {
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addNotification } = useContext(NotificationContext) || { addNotification: () => {} };

  // Load events on mount
  useEffect(() => {
    if (currentUser) {
      loadEvents();
      if (currentUser.role === 'participant') {
        loadMyRegistrations();
      }
    }
  }, [currentUser]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getAll();
      setEvents(response.data);
    } catch (error) {
      console.error('Error loading events:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMyRegistrations = async () => {
    try {
      const response = await registrationsAPI.getMyRegistrations();
      setRegistrations(response.data);
    } catch (error) {
      console.error('Error loading registrations:', error);
    }
  };

  const dataActions = {
    // --- Event Actions ---
    createEvent: async (eventData) => {
      try {
        const response = await eventsAPI.create(eventData);
        setEvents(prev => [...prev, response.data]);
        addNotification('Event Submitted', `"${eventData.title}" is pending approval.`);
        return { success: true, data: response.data };
      } catch (error) {
        addNotification('Error', error.message, 'error');
        return { success: false, error: error.message };
      }
    },

    approveEvent: async (eventId, shouldApprove) => {
      try {
        if (shouldApprove) {
          await adminAPI.approveEvent(eventId);
        } else {
          await adminAPI.rejectEvent(eventId, 'Event unlisted by admin');
        }
        await loadEvents();
        const event = events.find(e => e._id === eventId);
        addNotification(
          shouldApprove ? 'Event Approved' : 'Event Rejected',
          `"${event?.title}" is now ${shouldApprove ? 'approved' : 'rejected'}.`
        );
        return { success: true };
      } catch (error) {
        addNotification('Error', error.message, 'error');
        return { success: false, error: error.message };
      }
    },

    // --- Registration Actions ---
    registerForEvent: async (eventId, additionalInfo = {}) => {
      try {
        const response = await registrationsAPI.register(eventId, additionalInfo);
        setRegistrations(prev => [...prev, response.data]);
        const event = events.find(e => e._id === eventId);
        
        if (event?.isPaid) {
          addNotification('Payment Successful!', `Your payment of ₹${event.price} for "${event.title}" was confirmed.`);
        } else {
          addNotification('Registration Confirmed!', `You are registered for "${event.title}".`);
        }
        return { success: true, data: response.data };
      } catch (error) {
        addNotification('Error', error.message, 'error');
        return { success: false, error: error.message };
      }
    },

    checkInParticipant: async (ticketNumber) => {
      try {
        const response = await registrationsAPI.checkIn(ticketNumber);
        await loadMyRegistrations();
        addNotification('Check-in Successful', `Participant has been checked in.`);
        return { success: true, data: response.data };
      } catch (error) {
        addNotification('Error', error.message, 'error');
        return { success: false, error: error.message };
      }
    },

    refreshEvents: loadEvents,
    refreshRegistrations: loadMyRegistrations,
  };

  return { dataActions, users, events, registrations, loading };
};

export const DataProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  const { dataActions, users, events, registrations, loading } = useData(currentUser);

  return (
    <DataContext.Provider value={{ ...dataActions, users, events, registrations, loading }}>
      {children}
    </DataContext.Provider>
  );
};

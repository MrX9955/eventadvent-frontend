// Local development
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || 'Something went wrong');
  }

  return data;
};

// Auth API
export const authAPI = {
  register: (userData) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  
  login: (credentials) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  
  getMe: () => apiCall('/auth/me'),
  
  updateProfile: (profileData) => apiCall('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  }),
};

// Events API
export const eventsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/events${query ? `?${query}` : ''}`);
  },
  
  getById: (id) => apiCall(`/events/${id}`),
  
  create: (eventData) => apiCall('/events', {
    method: 'POST',
    body: JSON.stringify(eventData),
  }),
  
  update: (id, eventData) => apiCall(`/events/${id}`, {
    method: 'PUT',
    body: JSON.stringify(eventData),
  }),
  
  delete: (id) => apiCall(`/events/${id}`, {
    method: 'DELETE',
  }),
  
  getMyEvents: () => apiCall('/events/organizer/my-events'),
  
  getStatistics: (id) => apiCall(`/events/${id}/statistics`),
};

// Registrations API
export const registrationsAPI = {
  register: (eventId, additionalInfo = {}) => apiCall('/registrations', {
    method: 'POST',
    body: JSON.stringify({ eventId, additionalInfo }),
  }),
  
  getMyRegistrations: () => apiCall('/registrations/my-registrations'),
  
  getEventRegistrations: (eventId) => apiCall(`/registrations/event/${eventId}`),
  
  cancel: (id) => apiCall(`/registrations/${id}/cancel`, {
    method: 'PUT',
  }),
  
  checkIn: (ticketNumber) => apiCall('/registrations/check-in', {
    method: 'POST',
    body: JSON.stringify({ ticketNumber }),
  }),
  
  getByTicket: (ticketNumber) => apiCall(`/registrations/ticket/${ticketNumber}`),
};

// Feedback API
export const feedbackAPI = {
  submit: (feedbackData) => apiCall('/feedback', {
    method: 'POST',
    body: JSON.stringify(feedbackData),
  }),
  
  getMyFeedback: () => apiCall('/feedback/my-feedback'),
  
  getEventFeedback: (eventId) => apiCall(`/feedback/event/${eventId}`),
};

// Notifications API
export const notificationsAPI = {
  getAll: () => apiCall('/notifications'),
  
  markAsRead: (id) => apiCall(`/notifications/${id}/read`, {
    method: 'PUT',
  }),
  
  markAllAsRead: () => apiCall('/notifications/read-all', {
    method: 'PUT',
  }),
  
  sendEventUpdate: (eventId, message) => apiCall('/notifications/event-update', {
    method: 'POST',
    body: JSON.stringify({ eventId, message }),
  }),
};

// Admin API
export const adminAPI = {
  getPendingEvents: () => apiCall('/admin/events/pending'),
  
  approveEvent: (id) => apiCall(`/admin/events/${id}/approve`, {
    method: 'PUT',
  }),
  
  rejectEvent: (id, reason) => apiCall(`/admin/events/${id}/reject`, {
    method: 'PUT',
    body: JSON.stringify({ reason }),
  }),
  
  getAnalytics: () => apiCall('/admin/analytics'),
  
  getAllUsers: (role) => {
    const query = role ? `?role=${role}` : '';
    return apiCall(`/admin/users${query}`);
  },
  
  updateUserRole: (id, role) => apiCall(`/admin/users/${id}/role`, {
    method: 'PUT',
    body: JSON.stringify({ role }),
  }),
};

export default {
  auth: authAPI,
  events: eventsAPI,
  registrations: registrationsAPI,
  feedback: feedbackAPI,
  notifications: notificationsAPI,
  admin: adminAPI,
};

import { useState, createContext, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';

export const PageContext = createContext();

export const PageProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState(() => {
    // Initialize from URL hash or default to 'home'
    const hash = window.location.hash.slice(1);
    return hash || 'home';
  });
  const [pageData, setPageData] = useState(null);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.slice(1);
      setCurrentPage(hash || 'home');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pageActions = {
    navigate: (page, data = null) => {
      setCurrentPage(page);
      setPageData(data);
      // Update browser history
      window.history.pushState(null, '', `#${page}`);
    },
    ...pageData
  };

  return (
    <PageContext.Provider value={{ ...pageActions, currentPage }}>
      {children}
    </PageContext.Provider>
  );
};

// Navigation guard hook
export const useNavigationGuard = () => {
  const { currentUser } = useContext(AuthContext);
  const { navigate } = useContext(PageContext);

  const guardedNavigate = (page, data = null) => {
    if (!currentUser) {
      navigate('home');
      return;
    }

    const userRole = currentUser.role || (currentUser.isAdmin ? 'admin' : 'participant');

    // Define protected pages by role
    const organizerPages = ['organizer-dashboard', 'create-event', 'manage-participants'];
    const adminPages = ['admin-dashboard', 'manage-events', 'manage-users'];
    const participantPages = ['participant-dashboard', 'event-details', 'my-registrations'];

    // Block participants from accessing organizer pages
    if (userRole === 'participant' && organizerPages.includes(page)) {
      console.warn('Access denied: Participants cannot access organizer pages');
      navigate('participant-dashboard');
      return;
    }

    // Block participants from accessing admin pages
    if (userRole === 'participant' && adminPages.includes(page)) {
      console.warn('Access denied: Participants cannot access admin pages');
      navigate('participant-dashboard');
      return;
    }

    // Block organizers from accessing admin pages
    if (userRole === 'organizer' && adminPages.includes(page)) {
      console.warn('Access denied: Organizers cannot access admin pages');
      navigate('organizer-dashboard');
      return;
    }

    // Allow navigation
    navigate(page, data);
  };

  return guardedNavigate;
};
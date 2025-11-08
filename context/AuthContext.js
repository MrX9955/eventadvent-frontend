import { useState, createContext, useEffect } from 'react';
import { authAPI } from '../services/api';

export const AuthContext = createContext();

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authAPI.getMe()
        .then(response => {
          setCurrentUser(response.data);
        })
        .catch((error) => {
          console.log('No valid session, clearing token');
          localStorage.removeItem('token');
        })
        .finally(() => setAuthReady(true));
    } else {
      setAuthReady(true);
    }
  }, []);

  const authActions = {
    login: async (email, password) => {
      try {
        const response = await authAPI.login({ email, password });
        localStorage.setItem('token', response.data.token);
        setCurrentUser(response.data);
        return { success: true };
      } catch (error) {
        return { success: false, error: error.message };
      }
    },
    
    logout: () => {
      localStorage.removeItem('token');
      setCurrentUser(null);
      // Redirect to home page after logout
      window.location.hash = 'home';
    },
    
    register: async (name, email, password, role) => {
      try {
        const response = await authAPI.register({ name, email, password, role });
        localStorage.setItem('token', response.data.token);
        setCurrentUser(response.data);
        return { success: true, user: response.data };
      } catch (error) {
        return { success: false, error: error.message };
      }
    }
  };

  return { authActions, currentUser, authReady };
};

export const AuthProvider = ({ children }) => {
  const { authActions, currentUser, authReady } = useAuth();
  
  if (!authReady) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }
  
  return (
    <AuthContext.Provider value={{ ...authActions, currentUser, authReady }}>
      {children}
    </AuthContext.Provider>
  );
};

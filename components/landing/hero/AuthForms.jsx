import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LoginForm from './forms/LoginForm';
import RegisterForm from './forms/RegisterForm';
import AdminLoginForm from './forms/AdminLoginForm';
import SocialLoginButtons from './forms/SocialLoginButtons';

const AuthForms = ({ onLogin, onRegister, onAdminLogin }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(() => {
    // Initialize from URL search params
    const params = new URLSearchParams(window.location.search);
    return params.get('tab') || 'register';
  });

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setActiveTab(params.get('tab') || 'register');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    // Update URL without page reload
    const url = new URL(window.location);
    url.searchParams.set('tab', tab);
    window.history.pushState({}, '', url);
  };

  return (
    <div className="flex justify-center lg:justify-end">
      <div className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {t('hero.getStartedTitle')}
        </h2>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-300 mb-4">
          <button
            onClick={() => handleTabChange('register')}
            className={`flex-1 py-2 text-center text-sm font-medium transition-colors ${
              activeTab === 'register'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t('hero.register')}
          </button>
          <button
            onClick={() => handleTabChange('login')}
            className={`flex-1 py-2 text-center text-sm font-medium transition-colors ${
              activeTab === 'login'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t('hero.login')}
          </button>
          <button
            onClick={() => handleTabChange('admin')}
            className={`flex-1 py-2 text-center text-sm font-medium transition-colors ${
              activeTab === 'admin'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Form Content */}
        {activeTab === 'register' && <RegisterForm onSubmit={onRegister} />}
        {activeTab === 'login' && <LoginForm onSubmit={onLogin} />}
        {activeTab === 'admin' && <AdminLoginForm onSubmit={onAdminLogin} />}
        
        {activeTab !== 'admin' && <SocialLoginButtons />}
      </div>
    </div>
  );
};

export default AuthForms;

import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import Modal from '../common/Modal';
import RequestDemoModal from '../modals/RequestDemoModal';
import VideoModal from '../modals/VideoModal';
import HeroContent from './hero/HeroContent';
import AuthForms from './hero/AuthForms';

const HeroSection = () => {
  const { login, register } = useContext(AuthContext);
  const { addNotification } = useContext(NotificationContext);
  const { t } = useTranslation();
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const handleLogin = async (email, password) => {
    const result = await login(email, password);
    if (result.success) {
      addNotification(t('notifications.loginSuccessful'), t('notifications.welcomeBack'));
    } else {
      addNotification(t('notifications.loginFailed'), result.error || t('notifications.invalidCredentials'), 'error');
    }
  };

  const handleAdminLogin = async (email, password) => {
    try {
      const result = await login(email, password);
      if (result.success) {
        addNotification('Admin Login Successful', 'Welcome Admin!');
      } else {
        addNotification('Admin Login Failed', result.error || 'Invalid admin credentials. Use: admin@gmail.com / admin123', 'error');
      }
    } catch (error) {
      addNotification('Admin Login Failed', 'Server error. Please ensure backend is running.', 'error');
    }
  };

  const handleSignUp = async (name, email, password, role) => {
    try {
      const result = await register(name, email, password, role);
      if (result.success) {
        addNotification(t('notifications.registrationSuccessful'), t('notifications.welcomeMessage'));
      } else {
        addNotification(t('notifications.registrationFailed'), result.error || t('notifications.userExists'), 'error');
      }
    } catch (e) {
      addNotification(t('notifications.registrationFailed'), t('notifications.userExists'), 'error');
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-12rem)]">
          <HeroContent 
            onRequestDemo={() => setShowDemoModal(true)}
            onWatchVideo={() => setShowVideoModal(true)}
          />
          <AuthForms 
            onLogin={handleLogin}
            onRegister={handleSignUp}
            onAdminLogin={handleAdminLogin}
          />
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} title="Request a Demo" size="lg">
        <RequestDemoModal onClose={() => setShowDemoModal(false)} />
      </Modal>

      <Modal isOpen={showVideoModal} onClose={() => setShowVideoModal(false)} title="Watch Overview" size="lg">
        <VideoModal />
      </Modal>
    </div>
  );
};

export default HeroSection;
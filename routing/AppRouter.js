import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { PageContext } from '../context/PageContext';

// Layout
import Layout from '../components/layout/Layout';

// Landing Page
import LandingPage from '../components/LandingPage';

// Auth Pages
import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';

// Participant Pages
import ParticipantDashboard from '../features/participant/ParticipantDashboard';
import EventDetailsPage from '../features/participant/EventDetailsPage';
import MyRegistrationsPage from '../features/participant/MyRegistrationsPage';

// Organizer Pages
import OrganizerDashboard from '../features/organizer/OrganizerDashboard';
import CreateEventPage from '../features/organizer/CreateEventPage';
import ManageParticipantsPage from '../features/organizer/ManageParticipantsPage';

// Admin Pages
import AdminDashboard from '../features/admin/AdminDashboard';
import ManageEventsPage from '../features/admin/ManageEventsPage';
import ManageUsersPage from '../features/admin/ManageUsersPage';

// Product Pages
import MarketingPlusPage from '../features/products/MarketingPlusPage';
import BiginPage from '../features/products/BiginPage';
import MailPage from '../features/products/MailPage';
import SocialPage from '../features/products/SocialPage';
import SurveyPage from '../features/products/SurveyPage';
import MeetingPage from '../features/products/MeetingPage';

// EventAdvent Pages
import FeaturesPage from '../features/eventadvent/FeaturesPage';
import SolutionsPage from '../features/eventadvent/SolutionsPage';
import CustomersPage from '../features/eventadvent/CustomersPage';
import PricingPage from '../features/eventadvent/PricingPage';
import ResourcesPage from '../features/eventadvent/ResourcesPage';
import JumpstartPage from '../features/eventadvent/JumpstartPage';

export default function AppRouter() {
  const { currentUser, authReady } = useContext(AuthContext);
  const { currentPage } = useContext(PageContext);

  // Strict role-based access control
  const hasAccess = (requiredRole) => {
    if (!currentUser) return false;
    
    // Admin can access everything
    if (currentUser.role === 'admin' || currentUser.isAdmin) return true;
    
    // Strict check: user must have EXACT role match
    return currentUser.role === requiredRole;
  };

  // Redirect unauthorized users to their appropriate dashboard
  const redirectToRoleDashboard = () => {
    if (currentUser.role === 'admin' || currentUser.isAdmin) {
      return <AdminDashboard />;
    }
    if (currentUser.role === 'organizer') {
      return <OrganizerDashboard />;
    }
    return <ParticipantDashboard />;
  };

  const renderPage = () => {
    if (!currentUser) {
      switch (currentPage) {
        case 'login':
          return <LoginPage />;
        case 'register':
          return <RegisterPage />;
        case 'marketing-plus':
          return <MarketingPlusPage />;
        case 'bigin':
          return <BiginPage />;
        case 'mail':
          return <MailPage />;
        case 'social':
          return <SocialPage />;
        case 'survey':
          return <SurveyPage />;
        case 'meeting':
          return <MeetingPage />;
        case 'features':
          return <FeaturesPage />;
        case 'solutions':
          return <SolutionsPage />;
        case 'customers':
          return <CustomersPage />;
        case 'pricing':
          return <PricingPage />;
        case 'resources':
          return <ResourcesPage />;
        case 'jumpstart':
          return <JumpstartPage />;
        case 'home':
        default:
          return <LandingPage />;
      }
    }

    switch (currentPage) {
      // Participant Pages - Only participants and admins
      case 'participant-dashboard':
        if (!hasAccess('participant')) {
          return redirectToRoleDashboard();
        }
        return <ParticipantDashboard />;
      case 'event-details':
        if (!hasAccess('participant')) {
          return redirectToRoleDashboard();
        }
        return <EventDetailsPage />;
      case 'my-registrations':
        if (!hasAccess('participant')) {
          return redirectToRoleDashboard();
        }
        return <MyRegistrationsPage />;
        
      // Organizer Pages - Only organizers and admins
      case 'organizer-dashboard':
        if (!hasAccess('organizer')) {
          return redirectToRoleDashboard();
        }
        return <OrganizerDashboard />;
      case 'create-event':
        if (!hasAccess('organizer')) {
          return redirectToRoleDashboard();
        }
        return <CreateEventPage />;
      case 'manage-participants':
        if (!hasAccess('organizer')) {
          return redirectToRoleDashboard();
        }
        return <ManageParticipantsPage />;
        
      // Admin Pages - Only admins
      case 'admin-dashboard':
        if (!hasAccess('admin')) {
          return redirectToRoleDashboard();
        }
        return <AdminDashboard />;
      case 'manage-events':
        if (!hasAccess('admin')) {
          return redirectToRoleDashboard();
        }
        return <ManageEventsPage />;
      case 'manage-users':
        if (!hasAccess('admin')) {
          return redirectToRoleDashboard();
        }
        return <ManageUsersPage />;

      default:
        // Default to role-based dashboard
        if (currentUser.role === 'admin' || currentUser.isAdmin) return <AdminDashboard />;
        if (currentUser.role === 'organizer') return <OrganizerDashboard />;
        return <ParticipantDashboard />;
    }
  };

  if (!authReady) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  // If user is logged in, wrap the page in the main layout
  if (currentUser) {
    return (
      <Layout>
        {renderPage()}
      </Layout>
    );
  }

  // Otherwise, render landing page or auth pages without layout
  return renderPage();
}
/**
 * Asset utility functions for EventHub
 * Centralized asset management and imports
 */

// Example asset imports - uncomment and modify as needed when you add actual images

// Logos
// import eventHubLogo from '../assets/images/logos/eventhub-logo.svg';
// import eventHubLogoWhite from '../assets/images/logos/eventhub-logo-white.svg';

// Background images
// import heroBg from '../assets/images/backgrounds/hero-background.jpg';
// import ctaBg from '../assets/images/backgrounds/cta-background.jpg';

// Feature images
// import dashboardPreview from '../assets/images/features/dashboard-preview.png';
// import mobileApp from '../assets/images/features/mobile-app-showcase.png';

// Icons
// import securityIcon from '../assets/images/icons/security-icon.svg';
// import analyticsIcon from '../assets/images/icons/analytics-icon.svg';

// Testimonial images
// import testimonial1 from '../assets/images/testimonials/customer-1.jpg';
// import testimonial2 from '../assets/images/testimonials/customer-2.jpg';

/**
 * Asset collections for easy access
 * Uncomment and populate when you add actual images
 */

export const logos = {
  // main: eventHubLogo,
  // white: eventHubLogoWhite,
};

export const backgrounds = {
  // hero: heroBg,
  // cta: ctaBg,
};

export const features = {
  // dashboard: dashboardPreview,
  // mobile: mobileApp,
};

export const icons = {
  // security: securityIcon,
  // analytics: analyticsIcon,
};

export const testimonials = {
  // customer1: testimonial1,
  // customer2: testimonial2,
};

/**
 * Helper function to get asset URL
 * @param {string} category - Asset category (logos, backgrounds, etc.)
 * @param {string} name - Asset name
 * @returns {string} Asset URL or placeholder
 */
export const getAsset = (category, name) => {
  const assetCollections = {
    logos,
    backgrounds,
    features,
    icons,
    testimonials,
  };

  const collection = assetCollections[category];
  if (collection && collection[name]) {
    return collection[name];
  }

  // Return placeholder or default image
  return `https://via.placeholder.com/400x300?text=${category}+${name}`;
};

/**
 * Generate placeholder image URL
 * @param {number} width - Image width
 * @param {number} height - Image height
 * @param {string} text - Placeholder text
 * @returns {string} Placeholder URL
 */
export const getPlaceholder = (width = 400, height = 300, text = 'Image') => {
  return `https://via.placeholder.com/${width}x${height}?text=${encodeURIComponent(text)}`;
};
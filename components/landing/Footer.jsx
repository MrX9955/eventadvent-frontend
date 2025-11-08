import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">

          {/* Features Column */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.features')}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventWebsiteBuilder')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventMarketing')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.exhibitionManagement')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventSponsorshipManagement')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventLeadRetrieval')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventAnalytics')}</a></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.resources')}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.theGreenRoom')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.helpCenter')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.communityForum')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.blog')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.webinars')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.productUpdates')}</a></li>
            </ul>
          </div>

          {/* How we compare Column */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.howWeCompare')}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.airmeetAlternative')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.cventAlternative')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventbriteAlternative')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.hopinAlternative')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.swapcardAlternative')}</a></li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.pricing')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.contactUs')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.customers')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.gdprCompliance')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.newsletter')}</a></li>
            </ul>
          </div>

          {/* Explore Column */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.explore')}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventManagementSoftware')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventManagementSolution')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventPlanningSoftware')}</a></li>
              <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">{t('footer.eventTicketingSoftware')}</a></li>
            </ul>
          </div>
        </div>

        {/* Contact Email */}
        <div className="text-center mb-8">
          <a href={`mailto:${t('footer.supportEmail')}`} className="text-blue-600 dark:text-blue-400 hover:underline text-sm">
            📧 {t('footer.supportEmail')}
          </a>
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center items-center space-x-6 mb-8">

          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 hover:opacity-80 transition-opacity">
            <img src="/src/assets/images/icons/twitter-removebg-preview.png" alt="Twitter" className="w-full h-full object-contain scale-125" />
          </a>
          
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 hover:opacity-80 transition-opacity">
            <img src="/src/assets/images/icons/facebook.webp" alt="Facebook" className="w-full h-full object-contain" />
          </a>
      
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 hover:opacity-80 transition-opacity">
            <img src="/src/assets/images/icons/Instagram-removebg-preview.png" alt="Instagram" className="w-full h-full object-contain" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 hover:opacity-80 transition-opacity">
            <img src="/src/assets/images/icons/LinkedIn.png" alt="LinkedIn" className="w-full h-full object-contain" />
          </a>
          <a href="mailto:support@eventadventhub.com" className="flex items-center justify-center w-10 h-10 hover:opacity-80 transition-opacity">
            <img src="/src/assets/images/icons/email-removebg-preview.png" alt="Email" className="w-full h-full object-contain scale-125" />
          </a>
        </div>

        {/* Privacy Statement */}
        <div className="text-center mb-8">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{t('footer.privacyStatement')}</p>
          
          {/* Certification Badges */}
          <div className="flex justify-center items-center space-x-4 mb-6">
            <div className="flex items-center justify-center h-20">
              <img src="/src/assets/images/misc/GDPR-removebg-preview.png" alt="GDPR Certified" className="h-full object-contain" />
            </div>
            <div className="flex items-center justify-center h-20">
              <img src="/src/assets/images/misc/HIPAA-removebg-preview.png" alt="HIPAA Compliant" className="h-full object-contain" />
            </div>
            <div className="flex items-center justify-center h-20">
              <img src="/src/assets/images/misc/aicpa-removebg-preview.png" alt="AICPA Certified" className="h-full object-contain" />
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex justify-center mb-8">
          <div className="relative max-w-md w-full">
            <input
              type="text"
              placeholder={t('footer.searchPlaceholder')}
              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.home')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.contactUs')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.security')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.compliance')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.iprComplaints')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.antiSpamPolicy')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.termsOfService')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.privacyPolicy')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.cookiePolicy')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.gdprCompliance')}</a>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">{t('footer.abusePolicy')}</a>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-500 dark:text-gray-400">
          {t('footer.copyright')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
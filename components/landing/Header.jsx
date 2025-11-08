import { useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PageContext } from '../../context/PageContext';

const Header = () => {
  const { navigate } = useContext(PageContext);
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showProductsMenu, setShowProductsMenu] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'de', name: 'Deutsch' },
    { code: 'fr', name: 'Français' },
    { code: 'ja', name: '日本語' }
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('language', langCode);
    setShowLanguageMenu(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      // Hide top nav when scrolled more than 50px
      setIsScrolled(window.scrollY > 50);
    };

    const handleClickOutside = (event) => {
      if (showLanguageMenu && !event.target.closest('.language-selector')) {
        setShowLanguageMenu(false);
      }
      if (showProductsMenu && !event.target.closest('.products-dropdown')) {
        setShowProductsMenu(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showLanguageMenu, showProductsMenu]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Navigation Bar - Zoho Style (Main Company Nav) */}
      <div 
        className={`bg-white transition-all duration-300 ${
          isScrolled ? 'h-0 overflow-hidden opacity-0 border-0' : 'h-12 opacity-100 border-b border-gray-200'
        }`}
      >
        <div className="w-full px-20">
          <div className="flex justify-between items-center h-12">
            <div className="flex items-center space-x-10">
              <div className="flex items-center">
                <img 
                  src="/src/assets/images/logos/X-World.png" 
                  alt="X-World" 
                  className="h-10 w-auto object-contain"
                />
              </div>
              <nav className="hidden md:flex items-center space-x-6 text-sm">
                <button onClick={() => navigate('marketing-plus')} className="text-gray-700 hover:text-gray-900 font-medium">Marketing Plus</button>
                <button onClick={() => navigate('bigin')} className="text-gray-700 hover:text-gray-900 font-medium">Bigin</button>
                <button onClick={() => navigate('mail')} className="text-gray-700 hover:text-gray-900 font-medium">Mail</button>
                <button onClick={() => navigate('social')} className="text-gray-700 hover:text-gray-900 font-medium">Social</button>
                <button onClick={() => navigate('survey')} className="text-gray-700 hover:text-gray-900 font-medium">Survey</button>
                <button onClick={() => navigate('meeting')} className="text-gray-700 hover:text-gray-900 font-medium">Meeting</button>
                <div className="relative products-dropdown">
                  <button 
                    onClick={() => setShowProductsMenu(!showProductsMenu)}
                    className="text-gray-700 hover:text-gray-900 font-medium flex items-center"
                  >
                    All Products
                    <svg className="ml-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  {showProductsMenu && (
                    <div className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg py-2 z-50 border border-gray-200">
                      {/* Sales with submenu */}
                      <div 
                        className="relative"
                        onMouseEnter={() => setHoveredCategory('sales')}
                        onMouseLeave={() => setHoveredCategory(null)}
                      >
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium flex items-center justify-between">
                          Sales
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                        </button>
                        {hoveredCategory === 'sales' && (
                          <div className="absolute left-full top-0 ml-1 w-72 bg-white rounded-md shadow-lg py-2 border border-gray-200">
                            <div className="grid grid-cols-2 gap-2 p-2">
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">CRM</div>
                                <div className="text-xs text-gray-500">Comprehensive CRM platform</div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">Bigin</div>
                                <div className="text-xs text-gray-500">Simple CRM for small businesses</div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">Sign</div>
                                <div className="text-xs text-gray-500">Digital signature app</div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">SalesIQ</div>
                                <div className="text-xs text-gray-500">Live chat to engage</div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">RouteIQ</div>
                                <div className="text-xs text-gray-500">Comprehensive sales map</div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">Forms</div>
                                <div className="text-xs text-gray-500">Build online forms</div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">POS</div>
                                <div className="text-xs text-gray-500 flex items-center">
                                  <span className="bg-green-100 text-green-800 text-xs px-1 rounded mr-1">NEW</span>
                                  Retail POS to sell better
                                </div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">Bookings</div>
                                <div className="text-xs text-gray-500">Appointment scheduling app</div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900">Thrive</div>
                                <div className="text-xs text-gray-500">Loyalty platform to reward</div>
                              </button>
                              <button onClick={() => { setShowProductsMenu(false); }} className="text-left p-2 hover:bg-gray-50 rounded">
                                <div className="font-medium text-sm text-gray-900 flex items-center">
                                  CRM Plus
                                  <span className="bg-blue-100 text-blue-800 text-xs px-1 rounded ml-1">SUITES</span>
                                </div>
                                <div className="text-xs text-gray-500">Unified platform to deliver</div>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Marketing
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-100 font-medium"
                      >
                        Commerce and POS
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Service
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Finance
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Email, Storage, and Collaboration
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Human Resources
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Legal
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Security and IT Management
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        BI and Analytics
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Project Management
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        Developer Platforms
                      </button>
                      <button
                        onClick={() => { setShowProductsMenu(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-medium"
                      >
                        IoT
                      </button>
                    </div>
                  )}
                </div>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center text-sm text-gray-600 hover:text-gray-900">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <div className="relative language-selector">
                <button 
                  onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                  className="flex items-center text-sm text-gray-600 hover:text-gray-900"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {currentLanguage.name}
                  <svg className="ml-1 w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                {showLanguageMenu && (
                  <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                          i18n.language === lang.code ? 'bg-gray-50 text-blue-600' : 'text-gray-700'
                        }`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button 
                onClick={() => navigate('login')}
                className="text-sm font-semibold text-red-600 hover:text-red-700"
              >
                {t('header.signIn')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar - Product Specific (Backstage Style) - Slides up to top */}
      <div className="bg-gray-900 text-white shadow-lg">
        <div className="w-full px-24">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => navigate('home')} className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <img 
                src="/src/assets/images/logos/EventAdventHub.png" 
                alt="EventAdventHub" 
                className="h-12 w-auto object-contain"
              />
              <span className="text-xl font-bold text-white">{t('header.companyName')}</span>
            </button>
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => navigate('features')} className="text-white hover:text-gray-200 text-base font-medium">
                Features
              </button>
              <button onClick={() => navigate('solutions')} className="text-white hover:text-gray-200 text-base font-medium">
                Solutions
              </button>
              <button onClick={() => navigate('customers')} className="text-white hover:text-gray-200 text-base font-medium">
                Customers
              </button>
              <button onClick={() => navigate('pricing')} className="text-white hover:text-gray-200 text-base font-medium">
                Pricing
              </button>
              <button onClick={() => navigate('resources')} className="text-white hover:text-gray-200 text-base font-medium">
                Resources
              </button>
              <button onClick={() => navigate('jumpstart')} className="text-white hover:text-gray-200 text-base font-medium">
                Jumpstart
              </button>
              {isScrolled && (
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-white text-sm bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-medium transition-colors"
                >
                  {t('header.getStarted')}
                </button>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
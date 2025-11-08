import { useContext } from 'react';
import { PageContext } from '../../context/PageContext';

const FooterCTA = () => {
  const { navigate } = useContext(PageContext);

  return (
    <div className="bg-white dark:bg-gray-900 py-16">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Ready To Create Unforgettable Events?
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Join thousands of event professionals who trust EventAdventHub to deliver exceptional experiences.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate('register')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Start Your Free Trial
          </button>
          <button className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Schedule a Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default FooterCTA;
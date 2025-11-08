import React, { useContext } from 'react';
import { PageContext } from '../../context/PageContext';

const FinalCTA = () => {
  const { navigate } = useContext(PageContext);

  const handleSignUp = () => {
    navigate('login');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
          Bring The Spotlight To Your Event
        </h2>
        
        <button
          onClick={handleSignUp}
          className="inline-flex items-center px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold text-lg rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-red-500/50"
        >
          SIGN UP FOR FREE
        </button>
      </div>
    </section>
  );
};

export default FinalCTA;
import { Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const HeroContent = ({ onRequestDemo, onWatchVideo }) => {
  const { t } = useTranslation();

  return (
    <div className="text-white space-y-8">
      <div className="space-y-4">
        <p className="text-sm font-medium text-blue-300 uppercase tracking-wide">
          {t('hero.tagline')}
        </p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
          <span className="text-orange-400">{t('hero.title')}</span> {t('hero.titleRest')}
        </h1>
        <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
          {t('hero.subtitle')}
        </p>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          onClick={onRequestDemo}
          className="bg-transparent border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-gray-900 transition-colors"
        >
          {t('hero.requestDemo')}
        </button>
        <button 
          onClick={onWatchVideo}
          className="flex items-center text-white hover:text-blue-300 transition-colors"
        >
          <Play className="w-5 h-5 mr-2" />
          {t('hero.watchOverview')}
        </button>
      </div>
    </div>
  );
};

export default HeroContent;

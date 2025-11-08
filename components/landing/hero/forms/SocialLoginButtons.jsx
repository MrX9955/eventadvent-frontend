import { useTranslation } from 'react-i18next';

const SocialLoginButtons = () => {
  const { t } = useTranslation();

  return (
    <div className="mt-4 text-center">
      <p className="text-xs text-gray-600 mb-3">{t('hero.orSignUpUsing')}</p>
      <div className="flex justify-center space-x-3">
        <button className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <img src="/src/assets/images/icons/google-removebg-preview.png" alt="Google" className="w-5 h-5 object-contain" />
        </button>
        <button className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <img src="/src/assets/images/icons/microsoft.png" alt="Microsoft" className="w-5 h-5 object-contain" />
        </button>
        <button className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <img src="/src/assets/images/icons/LinkedIn.png" alt="LinkedIn" className="w-5 h-5 object-contain" />
        </button>
      </div>
    </div>
  );
};

export default SocialLoginButtons;

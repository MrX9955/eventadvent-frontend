import { useTranslation } from 'react-i18next';

const TrustedBySection = () => {
  const { t } = useTranslation();
  const brands = [
    { name: "Amazon", src: "/src/assets/images/logos/Amazon-Logo-removebg-preview.png" },
    { name: "Levi's", src: "/src/assets/images/logos/levis-removebg-preview.png" },
    { name: "PhonePe", src: "/src/assets/images/logos/phone_pay-removebg-preview.png" },
    { name: "The Hindu", src: "/src/assets/images/logos/The_Hindu-removebg-preview.png" },
    { name: "Hindustan Times", src: "/src/assets/images/logos/Hindustan_Times-removebg-preview.png" },
    { name: "The Nudge", src: "/src/assets/images/logos/nudge-removebg-preview.png" },
    { name: "Chanel", src: "/src/assets/images/logos/chanel-1-removebg-preview.png" },
    { name: "Gucci", src: "/src/assets/images/logos/Gucci-removebg-preview.png" },
    { name: "Rolex", src: "/src/assets/images/logos/rolex-removebg-preview.png" }
  ];

  return (
    <div className="py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
        {t('trustedBy.title')}
      </h2>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-16">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center justify-center h-28 w-40 hover:scale-110 transition-all duration-300">
              <img 
                src={brand.src} 
                alt={brand.name}
                className="max-h-24 max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustedBySection;

import { Lock, Shield, CheckCircle } from 'lucide-react';

const SecurityFeatures = () => {
  const features = [
    {
      icon: Lock,
      title: 'Data Encryption',
      description: 'All data is encrypted in transit and at rest using industry-standard AES-256 encryption protocols.'
    },
    {
      icon: Shield,
      title: 'Privacy Protection',
      description: 'No third-party tracking, no data mining, and full compliance with GDPR, CCPA, and other privacy regulations.'
    },
    {
      icon: CheckCircle,
      title: 'Certified Infrastructure',
      description: 'SOC 2 Type II certified data centers with 99.9% uptime guarantee and regular security audits.'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <div key={index} className="text-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/30">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
            <p className="text-blue-100 leading-relaxed">{feature.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default SecurityFeatures;

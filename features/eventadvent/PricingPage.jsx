import { useContext, useState } from 'react';
import { PageContext } from '../../context/PageContext';

const PricingPage = () => {
  const { navigate } = useContext(PageContext);
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Starter',
      icon: '🚀',
      monthlyPrice: 29,
      yearlyPrice: 290,
      description: 'Perfect for small events and beginners',
      features: [
        'Up to 100 attendees',
        'Basic registration forms',
        'Email notifications',
        'Mobile app access',
        'Basic analytics',
        'Email support'
      ],
      color: 'from-blue-500 to-cyan-500',
      popular: false
    },
    {
      name: 'Professional',
      icon: '⭐',
      monthlyPrice: 99,
      yearlyPrice: 990,
      description: 'For growing events and organizations',
      features: [
        'Up to 1,000 attendees',
        'Custom registration forms',
        'Payment processing',
        'Advanced analytics',
        'Custom branding',
        'Priority support',
        'API access',
        'Multiple event types'
      ],
      color: 'from-purple-500 to-pink-500',
      popular: true
    },
    {
      name: 'Enterprise',
      icon: '🏆',
      monthlyPrice: 299,
      yearlyPrice: 2990,
      description: 'For large-scale events and enterprises',
      features: [
        'Unlimited attendees',
        'White-label solution',
        'Dedicated account manager',
        'Custom integrations',
        'Advanced security',
        '24/7 phone support',
        'Custom contracts',
        'Training & onboarding',
        'SLA guarantee'
      ],
      color: 'from-orange-500 to-red-500',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-violet-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl md:text-2xl text-violet-100 mb-8">
              Choose the perfect plan for your events. No hidden fees.
            </p>
          </div>
        </div>
      </div>

      {/* Billing Toggle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-center items-center gap-4">
          <span className={`font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="relative inline-flex h-8 w-14 items-center rounded-full bg-violet-600 transition-colors"
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                billingCycle === 'yearly' ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`font-medium ${billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
            Yearly
            <span className="ml-2 text-sm text-green-600 font-semibold">Save 20%</span>
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                plan.popular ? 'transform scale-105 border-4 border-violet-500' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-center py-2 font-semibold">
                  Most Popular
                </div>
              )}
              <div className="p-8">
                <div className="text-5xl mb-4">{plan.icon}</div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">
                    ${billingCycle === 'monthly' ? plan.monthlyPrice : Math.floor(plan.yearlyPrice / 12)}
                  </span>
                  <span className="text-gray-600">/month</span>
                  {billingCycle === 'yearly' && (
                    <div className="text-sm text-gray-500 mt-1">
                      Billed ${plan.yearlyPrice} annually
                    </div>
                  )}
                </div>
                <button className={`w-full bg-gradient-to-r ${plan.color} text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105 mb-6`}>
                  Get Started
                </button>
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              { q: 'Can I change plans later?', a: 'Yes! You can upgrade or downgrade your plan at any time.' },
              { q: 'Is there a free trial?', a: 'Yes, we offer a 14-day free trial on all plans. No credit card required.' },
              { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.' },
              { q: 'Do you offer refunds?', a: 'Yes, we offer a 30-day money-back guarantee on all plans.' }
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-lg p-6 shadow">
                <h3 className="font-bold text-lg mb-2 text-gray-900">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl text-violet-100 mb-8">Our team is here to help you choose the right plan</p>
          <button className="bg-white text-violet-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-violet-50 transition-all transform hover:scale-105 shadow-lg">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;

// Example: How to use assets in CustomerTestimonials component
// This shows how to import and use customer photos from the assets folder

import { testimonials as testimonialImages } from '../../utils/assets';

const CustomerTestimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Event Director, TechCorp",
      avatar: "S",
      // When you have actual photos, replace avatar with:
      // photo: testimonialImages.sarah || require('../../assets/images/testimonials/sarah-johnson.jpg'),
      gradient: "from-blue-500 to-purple-600",
      text: "EventHub transformed how we manage our annual conference. The seamless integration of ticketing, attendee management, and analytics saved us countless hours and improved our attendee experience significantly."
    },
    {
      name: "Michael Chen",
      role: "Marketing Manager, Global Events Inc.",
      avatar: "M",
      // photo: testimonialImages.michael || require('../../assets/images/testimonials/michael-chen.jpg'),
      gradient: "from-green-500 to-teal-600",
      text: "The hybrid event capabilities are outstanding. We successfully hosted 5,000 in-person and 15,000 virtual attendees simultaneously. The platform handled everything flawlessly."
    },
    // ... other testimonials
  ];

  return (
    <div className="bg-white dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What our customers say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Don't just take our word for it - hear from event professionals who trust EventHub
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-gray-700 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                "{testimonial.text}"
              </blockquote>
              <div className="flex items-center">
                {/* When you have photos, replace this div with an img tag */}
                {testimonial.photo ? (
                  <img 
                    src={testimonial.photo} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                ) : (
                  <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold text-lg mr-4`}>
                    {testimonial.avatar}
                  </div>
                )}
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerTestimonials;
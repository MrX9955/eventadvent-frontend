import { useContext } from 'react';
import { PageContext } from '../../context/PageContext';

const CustomersPage = () => {
  const { navigate } = useContext(PageContext);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Event Director',
      company: 'TechConf Global',
      image: '👩‍💼',
      quote: 'EventAdventHub transformed how we manage our annual tech conference. Registration increased by 40%!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Manager',
      company: 'StartupWeek',
      image: '👨‍💻',
      quote: 'The analytics and reporting features helped us understand our audience better than ever before.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Community Lead',
      company: 'Creative Summit',
      image: '👩‍🎨',
      quote: 'Best event platform we\'ve used. The mobile app was a game-changer for attendee engagement.',
      rating: 5
    },
    {
      name: 'David Park',
      role: 'Operations Manager',
      company: 'Music Festival Co',
      image: '👨‍🎤',
      quote: 'Handled 50,000+ attendees flawlessly. The ticketing system is incredibly robust.',
      rating: 5
    },
    {
      name: 'Lisa Thompson',
      role: 'Fundraising Director',
      company: 'Charity Foundation',
      image: '👩‍⚕️',
      quote: 'Raised 3x more funds with their donation tracking and sponsor management tools.',
      rating: 5
    },
    {
      name: 'James Wilson',
      role: 'Training Coordinator',
      company: 'Corporate Learning',
      image: '👨‍🏫',
      quote: 'Perfect for our workshops. Certificate generation and attendance tracking are seamless.',
      rating: 5
    }
  ];

  const companies = [
    { name: 'TechCorp', logo: '🏢' },
    { name: 'StartupHub', logo: '🚀' },
    { name: 'Creative Co', logo: '🎨' },
    { name: 'MusicFest', logo: '🎵' },
    { name: 'EduLearn', logo: '📚' },
    { name: 'HealthPlus', logo: '⚕️' },
    { name: 'FinanceGroup', logo: '💼' },
    { name: 'RetailPro', logo: '🛍️' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <button
            onClick={() => navigate('home')}
            className="mb-8 flex items-center text-white hover:text-emerald-200 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Loved by Event Organizers Worldwide
            </h1>
            <p className="text-xl md:text-2xl text-emerald-100 mb-8">
              Join thousands of successful event organizers who trust EventAdventHub
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl font-bold text-emerald-600 mb-2">15,000+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl font-bold text-emerald-600 mb-2">50M+</div>
            <div className="text-gray-600">Tickets Sold</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl font-bold text-emerald-600 mb-2">150+</div>
            <div className="text-gray-600">Countries</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl font-bold text-emerald-600 mb-2">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          What Our Customers Say
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-emerald-600">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trusted Companies */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Trusted by Leading Organizations
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {companies.map((company, i) => (
              <div key={i} className="bg-white rounded-lg p-6 text-center shadow hover:shadow-lg transition-all">
                <div className="text-5xl mb-2">{company.logo}</div>
                <div className="font-semibold text-gray-900">{company.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Community of Success</h2>
          <p className="text-xl text-emerald-100 mb-8">Start creating amazing events today</p>
          <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-lg">
            Become a Customer
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomersPage;

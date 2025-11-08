import { useState, useEffect, useRef } from 'react';

// CSS-in-JS styles for continuous linear sliding animation
const animationStyles = `
  @keyframes continuousSlide {
    0% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(-100%);
    }
  }
  
  .testimonial-slider {
    overflow: hidden;
    position: relative;
    width: 100%;
  }
  
  .testimonial-track {
    display: flex;
    animation: continuousSlide 30s linear infinite;
    gap: 2rem;
  }
  
  .testimonial-card {
    flex: 0 0 350px;
    height: 280px;
    display: flex;
    flex-direction: column;
  }
  
  .testimonial-content {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  
  .testimonial-text {
    flex: 1;
  }
`;

// Inject styles into document head
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = animationStyles;
  document.head.appendChild(styleSheet);
}

// --- Reusable TestimonialCard Component ---
// Uniform sized card component for continuous sliding animation

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="testimonial-card rounded-2xl p-6 shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
      <div className="testimonial-content">
        {/* Stars */}
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        
        {/* Testimonial text */}
        <blockquote className="testimonial-text text-gray-700 dark:text-gray-300 mb-4 text-sm leading-relaxed overflow-hidden">
          "{testimonial.text}"
        </blockquote>
        
        {/* Author info */}
        <div className="flex items-center mt-auto">
          <div className={`w-10 h-10 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold text-sm mr-3`}>
            {testimonial.avatar}
          </div>
          <div>
            <div className="font-semibold text-gray-900 dark:text-white text-sm">{testimonial.name}</div>
            <div className="text-gray-600 dark:text-gray-400 text-xs">{testimonial.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- Main CustomerTestimonials Section Component ---

const CustomerTestimonials = () => {
  
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Event Director, TechCorp",
      avatar: "S",
      gradient: "from-blue-500 to-purple-600",
      text: "EventAdventHub transformed how we manage our annual conference. The seamless integration of ticketing, attendee management, and analytics saved us countless hours and improved our attendee experience significantly."
    },
    {
      name: "Michael Chen",
      role: "Marketing Manager, Global Events Inc.",
      avatar: "M",
      gradient: "from-green-500 to-teal-600",
      text: "The hybrid event capabilities are outstanding. We successfully hosted 5,000 in-person and 15,000 virtual attendees simultaneously. The platform handled everything flawlessly."
    },
    {
      name: "Emily Rodriguez",
      role: "Event Coordinator, Nonprofit Alliance",
      avatar: "E",
      gradient: "from-orange-500 to-red-600",
      text: "Customer support is exceptional. When we had a last-minute issue before our event, their team resolved it within minutes. The peace of mind is invaluable."
    },
    {
      name: "David Park",
      role: "Head of Events, Innovation Labs",
      avatar: "D",
      gradient: "from-purple-500 to-pink-600",
      text: "The analytics dashboard gives us insights we never had before. We can now make data-driven decisions for future events and show clear ROI to our stakeholders."
    },
    {
      name: "Lisa Thompson",
      role: "Conference Director, Professional Summit",
      avatar: "L",
      gradient: "from-teal-500 to-cyan-600",
      text: "EventAdventHub's mobile app kept our attendees engaged throughout the entire conference. The networking features led to 40% more meaningful connections compared to previous years."
    }
  ];

  // Duplicate testimonials for seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="bg-white dark:bg-gray-900 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Don't just take our word for it - hear from event professionals who trust EventAdventHub
          </p>
        </div>

        {/* Continuous sliding testimonials */}
        <div className="testimonial-slider">
          <div className="testimonial-track">
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerTestimonials;

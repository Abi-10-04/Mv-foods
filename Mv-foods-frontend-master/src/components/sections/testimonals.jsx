import React, { useState } from 'react';
import {
  LeftOutlined,
  RightOutlined,
  StarOutlined
} from "@ant-design/icons";


const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      name: "Karen R.",
      verified: true,
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      text: "Healthy & Easy! After 6 years, I finally found a dog food brand that works for my Golden (digestion)! My dog absolutely LOVES the food!"
    },
    {
      id: 2,
      name: "Alissa A.",
      verified: true,
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      text: "LOVE THIS FOOD! Super easy to feed, no prep and best of all, we know our dog is getting great, real ingredients. Her sensitive belly issues have been solved. We are huge fans of this food."
    },
    {
      id: 3,
      name: "Tim W.",
      verified: true,
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      text: "A 5 star winner! I'd give 6 stars if I could. Stu loves the food. We've look for a long time to find the right food - discovered Get Joy Freeze Dried and couldn't be happier. Super easy to feed, his poops are total perfection. Me and Stu are your biggest fans. We LOVE GJ!"
    },
    {
      id: 4,
      name: "Sarah M.",
      verified: true,
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
      text: "Amazing quality! My picky eater finally found something she loves. The freeze-dried raw meals are so convenient and healthy. Highly recommend to all pet parents!"
    },
    {
      id: 5,
      name: "Mike D.",
      verified: true,
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "Best dog food ever! My lab has never been healthier. His coat is shiny, energy levels are great, and digestion is perfect. Thank you for such an amazing product!"
    }
  ];

  const heroImage = "https://ganguram.com/cdn/shop/files/salted-potato-chips-1_37e0e47f-a4fd-482f-afea-fa834645167e.jpg?v=1756974100&width=480";

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % testimonials.length;
      visible.push(testimonials[index]);
    }
    return visible;
  };

  return (
    <div className="bg-gradient-to-br bg-[#FAF8F2] py-10 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Title */}
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Let customers speak for us
          </h3>
       

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Image Section */}
          <div className="w-full lg:w-1/3 flex-shrink-0">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={heroImage}
                alt="Happy dog with owner"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Testimonials Section */}
          <div className="w-full lg:w-2/3 relative">
            {/* Navigation Buttons */}
            <div className="flex justify-end gap-2 mb-6">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full bg-[#2E8B57] hover:bg-green-600 text-white flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110"
                aria-label="Previous testimonial"
              >
                <LeftOutlined className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full bg-[#2E8B57] hover:bg-green-600 text-white flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 border-2 border-green-700"
                aria-label="Next testimonial"
              >
                <RightOutlined className="w-6 h-6" />
              </button>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getVisibleTestimonials().map((testimonial, idx) => (
                <div
                  key={testimonial.id}
                  className="bg-[#F6C93A] rounded-2xl p-6 shadow-lg transform transition-all duration-500 hover:scale-105 flex flex-col"
                  style={{
                    animation: `slideIn 0.5s ease-out ${idx * 0.1}s both`
                  }}
                >
                  {/* Profile Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-green-600"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-800">{testimonial.name}</h3>
                        {testimonial.verified && (
                          <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <StarOutlined key={i} className="w-4 h-4 fill-gray-800 text-gray-800" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-800 text-sm leading-relaxed mb-4 flex-1">
                    {testimonial.text}
                  </p>

                
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex 
                      ? 'bg-green-600 w-8' 
                      : 'bg-green-300 hover:bg-green-400'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default TestimonialCarousel;
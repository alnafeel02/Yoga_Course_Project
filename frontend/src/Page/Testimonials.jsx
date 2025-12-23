import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonialsData = [
    {
      id: 1,
      quote: "YogaFlow has completely transformed my practice. The instructors are incredible and the community is so supportive. I've never felt more connected to my body and mind.",
      rating: 5,
      name: "Sarah Mitchell",
      title: "Yoga Practitioner",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      quote: "As someone with a busy schedule, the flexibility of online classes is a game-changer. The quality of instruction rivals any in-person studio I've attended.",
      rating: 5,
      name: "Michael Chen",
      title: "Business Executive",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      quote: "I recommend YogaFlow to all my clients. The progression from beginner to advanced is seamless, and the meditation courses have helped me manage stress better than ever.",
      rating: 5,
      name: "Emma Rodriguez",
      title: "Fitness Instructor",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    }
  ];

  return (
    <section className="w-full bg-primary py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-teal-100 font-semibold text-xl mb-4">Testimonials</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            What Our Students Say
          </h2>
          <p className="text-teal-100 text-base lg:text-lg max-w-2xl mx-auto">
            Join thousands of happy practitioners who have transformed their lives with YogaFlow.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonialsData.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-teal-700 bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 lg:p-10 border border-teal-500 hover:bg-opacity-70 transition-all duration-300"
            >
              {/* Quote Mark */}
              <p className="text-teal-300 text-5xl font-bold mb-4">„</p>

              {/* Quote Text */}
              <p className="text-white text-base lg:text-lg leading-relaxed mb-8">
                "{testimonial.quote}"
              </p>

              {/* Rating */}
              <div className="flex gap-2 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* User Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-white text-base">
                    {testimonial.name}
                  </h4>
                  <p className="text-teal-100 text-sm">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
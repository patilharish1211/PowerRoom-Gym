import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Jessica Martinez',
      role: 'Marketing Manager',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: "PowerRoom Gym completely transformed my fitness journey. The trainers are incredibly knowledgeable and supportive, and the facilities are top-notch. I've lost 30 pounds and gained so much confidence!",
      achievement: 'Lost 30 lbs in 6 months',
      program: 'Personal Training + Nutrition',
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: "As someone who works long hours, the 24/7 access has been a game-changer. The variety of equipment and classes keeps my workouts interesting. Best investment I've made for my health!",
      achievement: 'Improved strength by 40%',
      program: 'Premium Membership',
    },
    {
      name: 'Sarah Thompson',
      role: 'Teacher',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: "The group classes at PowerRoom are amazing! The instructors create such a positive, motivating environment. I've made great friends and achieved fitness goals I never thought possible.",
      achievement: 'Completed first marathon',
      program: 'Group Classes',
    },
    {
      name: 'David Rodriguez',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: "The personal training program here is exceptional. My trainer helped me recover from a back injury and get stronger than ever. The attention to detail and personalized approach is outstanding.",
      achievement: 'Recovered from injury',
      program: 'Rehabilitation Program',
    },
    {
      name: 'Emily Johnson',
      role: 'Nurse',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: "Working irregular shifts, I needed a gym that could accommodate my schedule. PowerRoom's flexibility and variety of classes have been perfect. The yoga classes help me unwind after long shifts.",
      achievement: 'Reduced stress & improved flexibility',
      program: 'Yoga & Wellness',
    },
    {
      name: 'Robert Kim',
      role: 'Retired',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      text: "At 65, I thought my best fitness days were behind me. PowerRoom proved me wrong! The trainers adapted everything to my needs, and I'm in the best shape of my life. Age is just a number!",
      achievement: 'Best fitness at 65',
      program: 'Senior Fitness Program',
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="section-padding bg-accent">
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Success <span className="text-white">Stories</span>
          </h2>
          <p className="text-lg sm:text-xl text-white max-w-3xl mx-auto">
            Hear from our amazing members who have transformed their lives at PowerRoom Gym.
            Your success story could be next!
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          key={currentTestimonial}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-12 sm:mb-16"
        >
          <div className="rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 lg:p-12 relative" style={{ backgroundColor: '#0F172B' }}>
            {/* Quote Icon */}
            <div className="absolute -top-4 sm:-top-6 left-4 sm:left-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-full flex items-center justify-center">
                <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-8 items-center">
              {/* Testimonial Content */}
              <div className="md:col-span-2">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Text */}
                <blockquote className="text-base sm:text-lg md:text-xl text-gray-300 mb-4 sm:mb-6 leading-relaxed">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                {/* Author Info */}
                <div className="mb-4">
                  <h4 className="text-lg sm:text-xl font-bold text-white">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-gray-400 text-sm sm:text-base">{testimonials[currentTestimonial].role}</p>
                </div>

                {/* Achievement Tags */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 sm:px-3 py-1 bg-red-500 text-white rounded-full text-xs sm:text-sm font-medium">
                    {testimonials[currentTestimonial].achievement}
                  </span>
                  <span className="px-2 sm:px-3 py-1 bg-slate-700 text-white rounded-full text-xs sm:text-sm font-medium">
                    {testimonials[currentTestimonial].program}
                  </span>
                </div>
              </div>

              {/* Author Image */}
              <div className="text-center">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full object-cover mx-auto shadow-lg"
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-6 sm:mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors duration-300"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </button>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial ? 'bg-red-500' : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors duration-300"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className={`rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg cursor-pointer transition-all duration-300 ${
                index === currentTestimonial ? 'ring-2 ring-highlight' : ''
              }`}
              style={{ backgroundColor: '#0F172B' }}
              onClick={() => setCurrentTestimonial(index)}
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-white text-sm sm:text-base">{testimonial.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-300">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-300 text-xs sm:text-sm line-clamp-3 mb-3">
                "{testimonial.text}"
              </p>

              <div className="text-xs">
                <span className="px-2 py-1 bg-secondary text-white rounded-full text-xs">
                  {testimonial.achievement}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { number: '98%', label: 'Member Satisfaction' },
              { number: '500+', label: 'Success Stories' },
              { number: '50lbs', label: 'Average Weight Loss' },
              { number: '6mo', label: 'Average Goal Achievement' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-white"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2">
                  {stat.number}
                </div>
                <div className="text-white text-sm sm:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12 sm:mt-16"
        >
          <p className="text-lg sm:text-xl text-white mb-6 sm:mb-8">
            Ready to write your own success story?
          </p>
          <button className="bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
            Start Your Journey Today
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
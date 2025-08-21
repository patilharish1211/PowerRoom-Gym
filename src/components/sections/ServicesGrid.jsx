import { motion } from 'framer-motion';
import { Dumbbell, Heart, Users, Target, Clock, Award, ArrowRight, Zap, Shield, Star, Brain, Flame, Trophy, Calendar } from 'lucide-react';

const ServicesGrid = () => {
  const services = [
    {
      icon: Brain,
      title: 'AI-Powered Training',
      description: 'Experience personalized workouts powered by artificial intelligence that adapts to your progress and goals.',
      features: ['Smart Algorithms', 'Progress Tracking', 'Adaptive Workouts'],
      color: 'from-highlight to-warning',
      bgColor: 'bg-highlight/10',
      iconColor: 'text-highlight',
    },
    {
      icon: Flame,
      title: 'HIIT & Cardio',
      description: 'High-intensity interval training and cardio sessions designed to maximize fat burn and cardiovascular health.',
      features: ['Fat Burning', 'Endurance Building', 'Heart Health'],
      color: 'from-warning to-success',
      bgColor: 'bg-warning/10',
      iconColor: 'text-warning',
    },
    {
      icon: Dumbbell,
      title: 'Strength Training',
      description: 'Build lean muscle mass and increase power with our comprehensive strength training programs.',
      features: ['Muscle Building', 'Power Training', 'Form Coaching'],
      color: 'from-success to-info',
      bgColor: 'bg-success/10',
      iconColor: 'text-success',
    },
    {
      icon: Users,
      title: 'Group Classes',
      description: 'Join our energetic group fitness classes and train alongside a motivated community.',
      features: ['Community Support', 'Variety of Classes', 'Expert Instructors'],
      color: 'from-info to-highlight',
      bgColor: 'bg-info/10',
      iconColor: 'text-info',
    },
    {
      icon: Target,
      title: 'Personal Coaching',
      description: 'Get one-on-one attention from certified trainers to achieve your specific fitness goals faster.',
      features: ['1-on-1 Sessions', 'Custom Plans', 'Goal Achievement'],
      color: 'from-highlight to-success',
      bgColor: 'bg-highlight/10',
      iconColor: 'text-highlight',
    },
    {
      icon: Award,
      title: 'Nutrition Guidance',
      description: 'Complement your workouts with expert nutrition coaching and personalized meal planning.',
      features: ['Meal Planning', 'Supplement Advice', 'Lifestyle Coaching'],
      color: 'from-warning to-info',
      bgColor: 'bg-warning/10',
      iconColor: 'text-warning',
    },
  ];

  const benefits = [
    { 
      icon: Shield, 
      title: 'Premium Safety', 
      description: 'State-of-the-art equipment with advanced safety protocols',
      color: 'text-success'
    },
    { 
      icon: Star, 
      title: 'Elite Trainers', 
      description: 'World-class certified professionals with proven results',
      color: 'text-warning'
    },
    { 
      icon: Zap, 
      title: 'Rapid Results', 
      description: 'See dramatic improvements in just 2-3 weeks',
      color: 'text-highlight'
    },
    { 
      icon: Trophy, 
      title: 'Success Guarantee', 
      description: 'Achieve your goals or get your money back',
      color: 'text-info'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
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
    <section className="section-padding bg-bgPrimary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-highlight to-warning rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-success to-info rounded-full blur-3xl"
        />
      </div>

      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-full text-sm font-semibold mb-8 glow-effect"
          >
            <div className="w-2 h-2 bg-highlight rounded-full animate-pulse"></div>
            <Zap className="w-4 h-4 text-highlight" />
            <span className="text-textPrimary">Elite Services</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-textPrimary mb-6">
            Everything You
            <br />
            <span className="text-gradient text-glow">Need to Dominate</span>
          </h2>
          <p className="text-xl md:text-2xl text-textSecondary max-w-4xl mx-auto leading-relaxed">
            Discover our comprehensive suite of cutting-edge fitness services designed to transform 
            your body, mind, and performance with AI-powered precision.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative card-modern overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-glow transition-all duration-300`}
                >
                  <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-textPrimary mb-4 group-hover:text-gradient transition-all duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-textSecondary leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 bg-highlight rounded-full"></div>
                      <span className="text-sm text-gray-300 font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Learn More Link */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className={`flex items-center gap-2 ${service.iconColor} font-semibold text-sm group-hover:gap-3 transition-all duration-300`}
                >
                  Explore More
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-highlight/20 transition-all duration-300"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="gradient-bg-animated rounded-3xl p-8 md:p-12 mb-16 relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                               radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`
            }}></div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">Why Choose FITCORE?</h3>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Join thousands of elite athletes and fitness enthusiasts who have transformed their lives with us
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold mb-2 text-white">{benefit.title}</h4>
                  <p className="text-white/80">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-textPrimary mb-6">
            Ready to <span className="text-gradient">Unleash Your Potential?</span>
          </h3>
          <p className="text-xl text-textSecondary mb-8 max-w-2xl mx-auto">
            Start your transformation journey today with a complimentary consultation and AI-powered fitness assessment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group btn-primary flex items-center justify-center gap-3"
            >
              <Zap className="w-5 h-5" />
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline flex items-center justify-center gap-3"
            >
              <Calendar className="w-5 h-5" />
              Schedule Tour
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGrid;
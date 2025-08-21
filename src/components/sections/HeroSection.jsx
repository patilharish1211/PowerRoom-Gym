import { motion } from 'framer-motion';
import { Play, Users, Calendar, Trophy, ArrowRight, Star, Zap, Target, Flame, Award } from 'lucide-react';

const HeroSection = () => {
  const stats = [
    { icon: Users, number: '5,000+', label: 'Active Members', color: 'text-highlight' },
    { icon: Calendar, number: '200+', label: 'Weekly Classes', color: 'text-success' },
    { icon: Trophy, number: '50+', label: 'Expert Trainers', color: 'text-warning' },
    { icon: Star, number: '4.9', label: 'Rating', color: 'text-info' },
  ];

  const features = [
    { icon: Target, text: 'AI-Powered Workouts' },
    { icon: Flame, text: '24/7 Premium Access' },
    { icon: Award, text: 'Personal Coaching' },
    { icon: Zap, text: 'Smart Nutrition Plans' },
  ];

  // Floating particles data
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full opacity-20"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              background: `rgba(233, 69, 96, ${Math.random() * 0.5 + 0.3})`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-highlight to-gradientMid rounded-full blur-3xl opacity-30"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-success to-info rounded-full blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-warning to-highlight rounded-full blur-3xl opacity-10"
        />
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-full text-sm font-semibold glow-effect"
            >
              <div className="w-2 h-2 bg-highlight rounded-full animate-pulse"></div>
              <Zap className="w-4 h-4 text-highlight" />
              <span className="text-textPrimary">Elite Fitness Revolution</span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none mb-4 sm:mb-6">
                <span className="text-textPrimary">Unleash</span>
                <br />
                <span className="text-gradient text-glow">Your Power</span>
                <br />
                <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-textSecondary">
                  Transform Everything
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg sm:text-xl lg:text-2xl text-textSecondary max-w-2xl leading-relaxed"
            >
              Experience the future of fitness with AI-powered workouts, world-class facilities, 
              and a community that pushes you beyond your limits.
            </motion.p>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-2 sm:gap-3 glass-card px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl hover:bg-glass/80 transition-all duration-300"
                >
                  <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-highlight flex-shrink-0" />
                  <span className="text-sm sm:text-base text-textSecondary font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group btn-primary flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4"
              >
                <Play className="w-5 h-5 sm:w-6 sm:h-6" />
                Start Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group btn-secondary flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                Book Free Trial
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-3xl glass-card p-4"
              >
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Modern gym interior"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[500px] xl:h-[600px] object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bgPrimary/80 via-transparent to-transparent rounded-2xl"></div>
              </motion.div>

              {/* Floating Success Card */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute -bottom-4 sm:-bottom-8 -left-4 sm:-left-8 glass-card p-3 sm:p-6 glow-effect floating-element"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-highlight to-warning rounded-full flex items-center justify-center">
                    <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-textPrimary">99%</div>
                    <div className="text-xs sm:text-sm text-textSecondary">Success Rate</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Members Card */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="absolute -top-4 sm:-top-8 -right-4 sm:-right-8 glass-card p-3 sm:p-4 glow-effect floating-element"
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-highlight to-success rounded-full border-2 border-bgPrimary"></div>
                    ))}
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-textPrimary">5,000+ Members</div>
                    <div className="text-xs text-textSecondary hidden sm:block">Join the elite</div>
                  </div>
                </div>
              </motion.div>

              {/* AI Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.6 }}
                className="absolute top-1/2 -left-8 sm:-left-12 glass-card p-2 sm:p-3 rounded-full glow-effect"
              >
                <Zap className="w-4 h-4 sm:w-6 sm:h-6 text-highlight animate-pulse" />
              </motion.div>
            </div>

            {/* Background Decorations */}
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-r from-highlight to-warning opacity-20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-success opacity-20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-12 sm:mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center group"
            >
              <div className="glass-card p-4 sm:p-6 hover:bg-glass/80 transition-all duration-300 group-hover:glow-effect">
                <stat.icon className={`w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3 ${stat.color}`} />
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-textPrimary mb-1">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-textSecondary">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-glass rounded-full flex justify-center cursor-pointer hover:border-highlight transition-colors glass-card"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-highlight rounded-full mt-2"
          ></motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
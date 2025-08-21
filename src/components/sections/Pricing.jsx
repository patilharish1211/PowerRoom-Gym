import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown, ArrowRight, Shield, Trophy, Target } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: 39,
      period: 'month',
      icon: Zap,
      popular: false,
      description: 'Perfect for fitness beginners ready to start their journey',
      features: [
        'Access to gym equipment',
        'Basic fitness assessment',
        'Mobile app access',
        'Locker room facilities',
        'Community support forum',
        'Basic workout plans',
      ],
      notIncluded: [
        'Group classes',
        'Personal training',
        '24/7 access',
        'Nutrition coaching',
        'Guest passes',
      ],
      color: 'border-textSecondary/30',
      buttonStyle: 'btn-secondary',
      cardBg: 'bg-bgSecondary/50',
    },
    {
      name: 'Elite',
      price: 79,
      period: 'month',
      icon: Star,
      popular: true,
      description: 'Most popular choice for serious fitness enthusiasts',
      features: [
        'Everything in Starter',
        'Unlimited group classes',
        '4 personal training sessions/month',
        '24/7 gym access',
        'AI-powered workout plans',
        'Nutrition consultation',
        'Guest passes (3/month)',
        'Priority booking',
        'Recovery zone access',
      ],
      notIncluded: [
        'Unlimited personal training',
        'Massage therapy',
        'Premium supplements',
      ],
      color: 'border-highlight ring-2 ring-highlight/50',
      buttonStyle: 'btn-primary',
      cardBg: 'bg-gradient-to-br from-highlight/5 to-warning/5',
    },
    {
      name: 'Champion',
      price: 129,
      period: 'month',
      icon: Crown,
      popular: false,
      description: 'Ultimate fitness experience for peak performance',
      features: [
        'Everything in Elite',
        'Unlimited personal training',
        'Weekly massage therapy',
        'Premium supplements included',
        'Unlimited guest passes',
        'VIP locker with amenities',
        'Dedicated parking spot',
        'Exclusive member events',
        'Concierge service',
        'Custom meal planning',
      ],
      notIncluded: [],
      color: 'border-warning',
      buttonStyle: 'bg-gradient-to-r from-warning to-success text-white px-8 py-4 rounded-full font-bold text-lg shadow-glow hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1',
      cardBg: 'bg-gradient-to-br from-warning/5 to-success/5',
    },
  ];

  const annualDiscount = 0.25; // 25% discount for annual plans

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
    <section className="section-padding bg-bgPrimary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-highlight to-warning rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.02, 0.06, 0.02],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-success to-info rounded-full blur-3xl"
        />
      </div>

      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-full text-sm font-semibold mb-8 glow-effect"
          >
            <div className="w-2 h-2 bg-highlight rounded-full animate-pulse"></div>
            <Trophy className="w-4 h-4 text-highlight" />
            <span className="text-textPrimary">Membership Plans</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-textPrimary mb-6">
            Choose Your <span className="text-gradient text-glow">Power Level</span>
          </h2>
          <p className="text-xl text-textSecondary max-w-3xl mx-auto mb-8">
            Select the membership plan that matches your fitness ambitions. 
            All plans include access to our world-class facilities and expert guidance.
          </p>
          
          {/* Annual Discount Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 gradient-bg-animated px-6 py-3 rounded-full font-semibold text-white shadow-glow"
          >
            <Star className="w-5 h-5" />
            Save 25% with Annual Membership!
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className={`relative ${plan.cardBg} backdrop-blur-md rounded-2xl sm:rounded-3xl shadow-xl border-2 ${plan.color} overflow-hidden ${
                plan.popular ? 'sm:transform sm:scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-highlight to-warning text-white text-center py-2 sm:py-3 font-bold text-sm sm:text-base">
                  <div className="flex items-center justify-center gap-2">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                    Most Popular
                    <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                </div>
              )}

              <div className={`p-4 sm:p-6 lg:p-8 ${plan.popular ? 'pt-12 sm:pt-16 lg:pt-20' : ''}`}>
                {/* Plan Header */}
                <div className="text-center mb-8">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-gradient-to-br from-highlight to-warning rounded-full flex items-center justify-center shadow-glow"
                  >
                    <plan.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl sm:text-2xl font-bold text-textPrimary mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-textSecondary text-xs sm:text-sm mb-4 sm:mb-6">
                    {plan.description}
                  </p>
                  
                  {/* Pricing */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-3xl sm:text-4xl font-bold text-textPrimary">
                        ${plan.price}
                      </span>
                      <span className="text-textSecondary text-sm sm:text-base">/{plan.period}</span>
                    </div>
                    <div className="text-xs sm:text-sm text-textSecondary mt-2">
                      Annual: ${Math.round(plan.price * 12 * (1 - annualDiscount))} 
                      <span className="text-success font-semibold"> (Save ${Math.round(plan.price * 12 * annualDiscount)})</span>
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div className="mb-6 sm:mb-8">
                  <ul className="space-y-2 sm:space-y-3">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-textSecondary text-sm sm:text-base">{feature}</span>
                      </motion.li>
                    ))}
                    {plan.notIncluded.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3 opacity-50">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5 flex items-center justify-center">
                          <div className="w-3 h-0.5 bg-textMuted rounded"></div>
                        </div>
                        <span className="text-textMuted line-through text-sm sm:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full ${plan.buttonStyle} flex items-center justify-center gap-2 text-sm sm:text-base py-3 sm:py-4`}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.button>

                {/* Additional Info */}
                <p className="text-xs text-textMuted text-center mt-3 sm:mt-4">
                  No commitment • Cancel anytime
                </p>
              </div>

              {/* Glow Effect for Popular Plan */}
              {plan.popular && (
                <div className="absolute inset-0 rounded-3xl shadow-glow-lg pointer-events-none"></div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="card-modern max-w-5xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-textPrimary mb-6 sm:mb-8 text-center">
              All Plans Include
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { icon: Shield, title: 'Free Trial', description: '7-day free trial for new members', color: 'text-success' },
                { icon: Trophy, title: 'No Setup Fee', description: 'Join today with zero enrollment costs', color: 'text-warning' },
                { icon: Target, title: 'Flexible Terms', description: 'Monthly or annual payment options', color: 'text-info' },
                { icon: Star, title: 'Money Back', description: '30-day satisfaction guarantee', color: 'text-highlight' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center group cursor-pointer"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 glass-card rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 group-hover:shadow-glow transition-all duration-300">
                    <item.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${item.color}`} />
                  </div>
                  <h4 className="font-semibold text-textPrimary mb-1 sm:mb-2 text-sm sm:text-base">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-textSecondary">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Corporate Plans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="gradient-bg-animated rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                                 radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`
              }}></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-white">
                Corporate & Group Memberships
              </h3>
              <p className="text-white/90 mb-4 sm:mb-6 text-sm sm:text-base">
                Special rates available for businesses and groups of 10 or more.
                Contact us for custom pricing and exclusive benefits.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Get Corporate Quote
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-bgPrimary transition-all duration-300"
                >
                  Learn More
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
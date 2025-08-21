import { motion } from 'framer-motion';
import { Gift, Clock, Percent, Users, Star, Calendar, ArrowRight, Zap, Trophy, Heart } from 'lucide-react';

const Promotions = () => {
  const promotions = [
    {
      id: 1,
      title: 'New Year, New You!',
      subtitle: 'Limited Time Offer',
      description: 'Start your fitness journey with our biggest discount of the year. Join now and save big on your first year membership.',
      discount: '50% OFF',
      originalPrice: '$59',
      salePrice: '$29',
      period: 'first 3 months',
      validUntil: '2024-02-29',
      icon: Gift,
      gradient: 'from-primary to-tertiary',
      features: [
        'Free fitness assessment',
        'Complimentary personal training session',
        'Access to all group classes',
        'Nutrition consultation included',
      ],
      popular: true,
    },
    {
      id: 2,
      title: 'Student Special',
      subtitle: 'Academic Year Discount',
      description: 'Students get exclusive access to our facilities at a fraction of the cost. Valid student ID required.',
      discount: '40% OFF',
      originalPrice: '$59',
      salePrice: '$35',
      period: 'monthly',
      validUntil: '2024-08-31',
      icon: Users,
      gradient: 'from-secondary to-primary',
      features: [
        'Valid student ID required',
        'Access during off-peak hours',
        'Group classes included',
        'Study-friendly quiet zones',
      ],
      popular: false,
    },
    {
      id: 3,
      title: 'Bring a Friend',
      subtitle: 'Referral Bonus',
      description: 'Refer a friend and both of you get a month free! The more friends you bring, the more you save.',
      discount: '1 Month FREE',
      originalPrice: 'Per Referral',
      salePrice: 'FREE',
      period: 'for both members',
      validUntil: 'Ongoing',
      icon: Star,
      gradient: 'from-accent to-warning',
      features: [
        'Both members get 1 month free',
        'No limit on referrals',
        'Friend must be new member',
        'Additional perks for multiple referrals',
      ],
      popular: false,
    },
  ];

  const quickOffers = [
    { icon: Trophy, title: 'Free Trial Week', description: '7 days unlimited access', color: 'bg-primary' },
    { icon: Heart, title: 'Health Assessment', description: 'Complimentary fitness evaluation', color: 'bg-tertiary' },
    { icon: Zap, title: 'Quick Start Program', description: '30-day beginner program', color: 'bg-accent' },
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
    <section className="section-padding relative overflow-hidden" style={{ backgroundColor: '#0F172B' }}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-tertiary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-3xl"></div>
      </div>

      <div className="container-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-tertiary/10 text-primary px-6 py-3 rounded-full text-sm font-semibold mb-6"
          >
            <Percent className="w-4 h-4" />
            Exclusive Deals
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
            Special
            <br />
            <span className="bg-gradient-to-r from-primary via-tertiary to-accent bg-clip-text text-transparent">
              Offers
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Transform your fitness journey with our exclusive deals and limited-time offers.
            Start today and save big on your path to a healthier you.
          </p>
        </motion.div>

        {/* Quick Offers Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {quickOffers.map((offer, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="rounded-2xl p-6 shadow-lg border border-gray-600 text-center group"
              style={{ backgroundColor: '#0F172B' }}
            >
              <div className={`w-16 h-16 ${offer.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <offer.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{offer.title}</h3>
              <p className="text-gray-300 text-sm">{offer.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Promotions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8 mb-20"
        >
          {promotions.map((promo, index) => (
            <motion.div
              key={promo.id}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className={`relative rounded-3xl shadow-2xl overflow-hidden border border-gray-600 ${
                promo.popular ? 'ring-2 ring-red-500 transform scale-105' : ''
              }`}
              style={{ backgroundColor: '#0F172B' }}
            >
              {/* Popular Badge */}
              {promo.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary to-tertiary text-black text-center py-3 font-bold z-10">
                  <div className="flex items-center justify-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    🔥 Most Popular
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                </div>
              )}

              {/* Header with Gradient */}
              <div className={`bg-gradient-to-br ${promo.gradient} text-white p-8 ${promo.popular ? 'pt-16' : ''} relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-white bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                      <promo.icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                      {promo.subtitle}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-black mb-3 text-white">{promo.title}</h3>
                  <p className="text-white leading-relaxed">{promo.description}</p>
                </div>
              </div>

              {/* Pricing Section */}
              <div className="p-8 text-center" style={{ backgroundColor: '#0F172B' }}>
                <div className="mb-6">
                  <div className="text-5xl font-black text-white mb-3">
                    {promo.discount}
                  </div>
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <span className="text-3xl font-bold text-white">
                      {promo.salePrice}
                    </span>
                    <span className="text-xl text-gray-500 line-through">
                      {promo.originalPrice}
                    </span>
                  </div>
                  <div className="text-sm text-gray-300 font-medium">
                    {promo.period}
                  </div>
                </div>
                
                <div className="flex items-center justify-center gap-2 text-sm text-gray-300 bg-gray-800 rounded-full px-4 py-2">
                  <Clock className="w-4 h-4" />
                  Valid until {promo.validUntil}
                </div>
              </div>

              {/* Features */}
              <div className="p-8 pt-0">
                <ul className="space-y-4 mb-8">
                  {promo.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-primary to-tertiary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <span className="text-gray-300 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 bg-gradient-to-r ${promo.gradient} text-white hover:shadow-xl flex items-center justify-center gap-2 group`}
                >
                  Claim This Offer
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Urgency Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-900 via-primary to-slate-900 text-white rounded-3xl p-12 text-center relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-white bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          </div>
          
          <div className="relative z-10">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center justify-center gap-3 mb-6"
            >
              <Clock className="w-8 h-8" />
              <span className="text-2xl font-bold">Limited Time Only!</span>
            </motion.div>
            
            <h3 className="text-4xl md:text-5xl font-black mb-6">
              Don't Wait - Transform Your Life Today!
            </h3>
            
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              Join thousands of satisfied members who have transformed their lives at PowerRoom Gym. 
              Your fitness journey starts with a single decision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                style={{ backgroundColor: '#0F172B' }}
              >
                View All Offers
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-primary transition-all duration-300"
              >
                Contact Us
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Terms and Conditions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-400 max-w-4xl mx-auto leading-relaxed">
            * Terms and conditions apply. Offers cannot be combined. New members only unless specified. 
            Valid ID required for student and senior discounts. Prices subject to change without notice.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Promotions;
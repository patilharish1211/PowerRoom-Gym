import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Dumbbell,
  Heart,
  ArrowUp,
  Send,
  Star,
  Award,
  Users
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    'Quick Links': [
      { name: 'Home', href: '#home' },
      { name: 'About Us', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'Classes', href: '#classes' },
      { name: 'Trainers', href: '#trainers' },
      { name: 'Pricing', href: '#pricing' },
    ],
    'Services': [
      { name: 'Personal Training', href: '#personal-training' },
      { name: 'Group Classes', href: '#group-classes' },
      { name: 'Nutrition Coaching', href: '#nutrition' },
      { name: 'Strength Training', href: '#strength' },
      { name: 'Cardio Workouts', href: '#cardio' },
      { name: 'Yoga & Pilates', href: '#yoga' },
    ],
    'Support': [
      { name: 'Contact Us', href: '#contact' },
      { name: 'FAQ', href: '#faq' },
      { name: 'Membership', href: '#membership' },
      { name: 'Billing Support', href: '#billing' },
      { name: 'Facility Tour', href: '#tour' },
      { name: 'Corporate Plans', href: '#corporate' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-500' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:bg-blue-400' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:bg-red-500' },
  ];

  const stats = [
    { icon: Users, number: '2,500+', label: 'Happy Members' },
    { icon: Award, number: '15+', label: 'Years Experience' },
    { icon: Star, number: '4.9', label: 'Average Rating' },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Fitness Street', 'Downtown District', 'City, State 12345'],
      color: 'bg-primary',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['(555) 123-4567', 'Mon-Sun: 5AM-11PM'],
      color: 'bg-accent',
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@powerroomgym.com', 'Response within 24hrs'],
      color: 'bg-tertiary',
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon-Thu: 5AM-11PM', 'Fri-Sun: 6AM-10PM'],
      color: 'bg-secondary',
    },
  ];

  return (
    <footer className="relative text-white overflow-hidden" style={{ backgroundColor: '#0F172B' }}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-tertiary/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content */}
      <div className="container-max section-padding relative z-10">
        {/* Top Section - Brand & Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Logo */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-primary via-tertiary to-accent rounded-2xl flex items-center justify-center">
                <Dumbbell className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-warning rounded-full flex items-center justify-center">
                <Star className="w-3 h-3 text-white" />
              </div>
            </div>
            <div className="text-left">
              <h3 className="text-4xl font-black bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                PowerRoom
              </h3>
              <p className="text-gray-400 font-medium">Elite Fitness Club</p>
            </div>
          </div>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Join the PowerRoom family and transform your life with our world-class facilities, 
            expert trainers, and supportive community. Your fitness journey starts here.
          </p>

          {/* Newsletter Signup */}
          <div className="max-w-md mx-auto">
            <div className="flex gap-2 p-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl">
              <input
                type="email"
                placeholder="Enter your email for fitness tips"
                className="flex-1 px-4 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-primary to-tertiary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:shadow-lg transition-all duration-300"
              >
                <Send className="w-4 h-4" />
                Subscribe
              </motion.button>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Join 2,500+ members getting weekly fitness tips
            </p>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:scale-105">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-accent" />
                <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Links and Contact Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          {/* Links Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-2xl font-bold mb-8 bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent">
              Quick Navigation
            </h4>
            <div className="grid md:grid-cols-3 gap-8">
              {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
                <div key={category}>
                  <h5 className="text-lg font-semibold mb-4 text-white">{category}</h5>
                  <ul className="space-y-2">
                    {links.map((link, index) => (
                      <li key={index}>
                        <a
                          href={link.href}
                          className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm hover:translate-x-1 inline-block"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-2xl font-bold mb-8 bg-gradient-to-r from-accent to-warning bg-clip-text text-transparent">
              Get In Touch
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="group">
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:scale-105">
                    <div className={`w-12 h-12 ${info.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <h5 className="font-semibold text-white mb-2">{info.title}</h5>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-400 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h4 className="text-xl font-bold mb-6 text-white">Follow Our Journey</h4>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center transition-all duration-300 ${social.color}`}
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6 text-white" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20 backdrop-blur-md relative z-10">
        <div className="container-max py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2024 PowerRoom Gym. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Designed with <Heart className="w-3 h-3 inline text-red-500" /> for fitness enthusiasts
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <a href="#privacy" className="hover:text-accent transition-colors duration-300">
                  Privacy
                </a>
                <span>•</span>
                <a href="#terms" className="hover:text-accent transition-colors duration-300">
                  Terms
                </a>
                <span>•</span>
                <a href="#cookies" className="hover:text-accent transition-colors duration-300">
                  Cookies
                </a>
              </div>

              {/* Back to Top Button */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 bg-gradient-to-r from-primary to-tertiary rounded-2xl flex items-center justify-center hover:shadow-lg transition-all duration-300"
                aria-label="Back to top"
              >
                <ArrowUp className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-attention to-red-600 text-white py-3 relative z-10"
      >
        <div className="container-max">
          <p className="text-center text-sm font-medium">
            <strong>24/7 Emergency:</strong> (555) 123-4568 | 
            <span className="ml-2">Security & Medical Assistance Always Available</span>
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
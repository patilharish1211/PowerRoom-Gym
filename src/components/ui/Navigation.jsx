import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, Dumbbell, Phone, Calendar, ArrowRight, Zap, Star, Shield, ChevronDown, Home, Grid3X3, Users, Mail } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const mainNavItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Classes', href: '#classes' },
    { name: 'Contact', href: '#contact' },
  ];

  const dropdownItems = [
    { name: 'Facilities', href: '#facilities' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Pricing', href: '#pricing' },
  ];

  const allNavItems = [...mainNavItems, ...dropdownItems];

  const bottomNavItems = [
    { name: 'Home', href: '#home', icon: Home },
    { name: 'Services', href: '#services', icon: Grid3X3 },
    { name: 'Classes', href: '#classes', icon: Calendar },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 transition-all duration-500"
      style={{ zIndex: 9999 }}
    >
      <div className={`mx-auto mt-2 sm:mt-4 w-[95%] max-w-7xl rounded-xl sm:rounded-2xl transition-all duration-500 ${
        isScrolled
          ? 'glass-card shadow-glow backdrop-blur-xl'
          : 'glass-card shadow-xl backdrop-blur-md'
      }`}>
        <div className="flex items-center justify-between py-3 sm:py-4 px-4 sm:px-6">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => scrollToSection('#home')}
          >
            <div className="relative">
              <motion.div
                whileHover={{ rotate: 12 }}
                transition={{ duration: 0.3 }}
                className="w-12 h-12 bg-gradient-to-br from-highlight via-warning to-success rounded-xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300"
              >
                <Dumbbell className="w-6 h-6 text-white" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-highlight rounded-full flex items-center justify-center"
              >
                <Zap className="w-2 h-2 text-white" />
              </motion.div>
            </div>
            <div className="hidden xs:block">
              <h1 className="text-xl sm:text-2xl font-black text-textPrimary group-hover:text-gradient transition-all duration-300">
                FITCORE
              </h1>
              <p className="text-xs font-medium text-textSecondary hidden sm:block">
                Elite Performance
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {mainNavItems.map((item, index) => (
              <motion.a
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => scrollToSection(item.href)}
                className="relative text-gray-300 hover:text-white transition-all duration-300 cursor-pointer font-medium"
              >
                {item.name}
              </motion.a>
            ))}
            
            {/* More Dropdown */}
            <div className="relative z-50">
              <motion.button
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 text-gray-300 hover:text-white transition-all duration-300 cursor-pointer font-medium"
              >
                More
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </motion.button>
              
              {/* Dropdown Menu */}
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{
                  opacity: isDropdownOpen ? 1 : 0,
                  y: isDropdownOpen ? 0 : -10,
                  scale: isDropdownOpen ? 1 : 0.95
                }}
                transition={{ duration: 0.2 }}
                className={`absolute top-full right-0 mt-2 w-48 glass-card rounded-xl shadow-2xl border border-white/10 overflow-hidden z-[9999] ${
                  isDropdownOpen ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{
                  backgroundColor: 'rgba(15, 23, 43, 0.95)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)'
                }}
              >
                {dropdownItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{
                      opacity: isDropdownOpen ? 1 : 0,
                      x: isDropdownOpen ? 0 : -10
                    }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    onClick={() => scrollToSection(item.href)}
                    className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 cursor-pointer font-medium border-b border-white/5 last:border-b-0"
                  >
                    {item.name}
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="hidden xl:flex items-center gap-2 text-textSecondary hover:text-highlight transition-all duration-300 px-4 py-2 rounded-xl glass-button font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span>(555) 123-4567</span>
            </motion.button>
            
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group btn-primary flex items-center gap-2 text-sm lg:text-base px-4 lg:px-8 py-3 lg:py-4"
            >
              <Calendar className="w-4 h-4" />
              <span className="hidden lg:inline">Start Free Trial</span>
              <span className="lg:hidden">Trial</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 sm:p-3 rounded-lg sm:rounded-xl glass-button text-textPrimary hover:text-highlight transition-all duration-300"
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isOpen ? 'auto' : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="lg:hidden overflow-hidden"
        >
          <div className="px-4 sm:px-6 pb-4 sm:pb-6 space-y-2 border-t border-glass">
            <div className="pt-3 sm:pt-4 space-y-3">
              {allNavItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{
                    opacity: isOpen ? 1 : 0,
                    x: isOpen ? 0 : -20
                  }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => scrollToSection(item.href)}
                  className="block text-gray-300 hover:text-white transition-all duration-300 cursor-pointer font-medium"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
            
            {/* Mobile CTA Buttons */}
            <div className="pt-3 sm:pt-4 space-y-3 border-t border-white/10">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: isOpen ? 1 : 0, 
                  y: isOpen ? 0 : 20 
                }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="flex items-center gap-2 text-textSecondary hover:text-highlight transition-all duration-300 px-4 py-2 rounded-xl glass-button w-full font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </motion.button>
              
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: isOpen ? 1 : 0, 
                  y: isOpen ? 0 : 20 
                }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Start Free Trial
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Navigation for Mobile */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="fixed bottom-0 left-0 right-0 md:hidden z-50"
      >
        <div className="border-t border-white/10 px-2 py-2" style={{ backgroundColor: '#0F172B' }}>
          <div className="flex items-center justify-around">
            {bottomNavItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(item.href)}
                className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-gray-400 hover:text-white transition-all duration-300 group"
              >
                <div className="p-2 rounded-lg group-hover:bg-white/10 transition-all duration-300">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium">{item.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
};

export default Navigation;
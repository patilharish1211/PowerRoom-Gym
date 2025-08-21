import { motion } from 'framer-motion';
import Navigation from './components/ui/Navigation';
import HeroSection from './components/sections/HeroSection';
import ServicesGrid from './components/sections/ServicesGrid';
import Facilities from './components/sections/Facilities';
import ClassesSchedule from './components/sections/ClassesSchedule';
import Trainers from './components/sections/Trainers';
import Pricing from './components/sections/Pricing';
import Testimonials from './components/sections/Testimonials';
import Promotions from './components/sections/Promotions';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bgPrimary text-textPrimary overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section id="home">
          <HeroSection />
        </section>

        {/* Services Section */}
        <section id="services">
          <ServicesGrid />
        </section>

        {/* Facilities Section */}
        <section id="facilities">
          <Facilities />
        </section>

        {/* Classes & Schedule Section */}
        <section id="classes">
          <ClassesSchedule />
        </section>

        {/* Trainers Section */}
        <section id="trainers">
          <Trainers />
        </section>

        {/* Pricing Section */}
        <section id="pricing">
          <Pricing />
        </section>

        {/* Testimonials Section */}
        <section id="testimonials">
          <Testimonials />
        </section>

        {/* Promotions Section */}
        <section id="promotions">
          <Promotions />
        </section>

        {/* Contact Section */}
        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Loading Animation Overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="fixed inset-0 bg-bgPrimary z-50 flex items-center justify-center pointer-events-none"
        style={{ display: 'none' }}
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 glass-card rounded-full flex items-center justify-center mb-4 sm:mb-6 mx-auto glow-effect">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 sm:w-10 sm:h-10 border-2 sm:border-3 border-highlight border-t-transparent rounded-full"
            />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl sm:text-3xl font-black text-textPrimary mb-2"
          >
            FITCORE
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-textSecondary text-sm sm:text-base"
          >
            Unleashing your potential...
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-r from-highlight to-warning rounded-full blur-3xl opacity-10"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.15, 0.05],
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
          className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-80 sm:h-80 bg-gradient-to-r from-success to-info rounded-full blur-3xl opacity-5"
        />
      </div>
    </div>
  );
}

export default App;

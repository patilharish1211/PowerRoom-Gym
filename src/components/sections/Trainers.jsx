import { motion } from 'framer-motion';
import { Star, Award, Users, Calendar } from 'lucide-react';

const Trainers = () => {
  const trainers = [
    {
      name: 'Sarah Johnson',
      title: 'Head Personal Trainer',
      image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialties: ['Strength Training', 'Weight Loss', 'Nutrition'],
      experience: '8 years',
      rating: 4.9,
      clients: 150,
      bio: 'Certified personal trainer with expertise in strength training and nutrition coaching. Passionate about helping clients achieve sustainable fitness goals.',
      certifications: ['NASM-CPT', 'Precision Nutrition', 'TRX Certified'],
    },
    {
      name: 'Mike Rodriguez',
      title: 'Fitness Specialist',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialties: ['HIIT', 'Functional Training', 'Sports Performance'],
      experience: '6 years',
      rating: 4.8,
      clients: 120,
      bio: 'Former athlete turned fitness coach, specializing in high-intensity training and sports performance enhancement for all fitness levels.',
      certifications: ['ACSM-CPT', 'FMS Level 2', 'Kettlebell Certified'],
    },
    {
      name: 'Emma Chen',
      title: 'Yoga & Wellness Coach',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialties: ['Yoga', 'Pilates', 'Mindfulness', 'Flexibility'],
      experience: '10 years',
      rating: 5.0,
      clients: 200,
      bio: 'Experienced yoga instructor and wellness coach focused on mind-body connection, flexibility, and stress reduction through movement.',
      certifications: ['RYT-500', 'Pilates Certified', 'Meditation Teacher'],
    },
    {
      name: 'David Thompson',
      title: 'Strength & Conditioning Coach',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialties: ['Powerlifting', 'Bodybuilding', 'Rehabilitation'],
      experience: '12 years',
      rating: 4.9,
      clients: 180,
      bio: 'Veteran strength coach with extensive experience in powerlifting and bodybuilding. Specializes in injury prevention and rehabilitation.',
      certifications: ['CSCS', 'USAW Level 2', 'Corrective Exercise'],
    },
    {
      name: 'Lisa Park',
      title: 'Group Fitness Instructor',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialties: ['Dance Fitness', 'Zumba', 'Cardio Kickboxing'],
      experience: '5 years',
      rating: 4.8,
      clients: 300,
      bio: 'Energetic group fitness instructor who brings fun and motivation to every class. Expert in dance-based fitness and high-energy workouts.',
      certifications: ['Zumba Certified', 'Kickboxing Instructor', 'Group Fitness'],
    },
    {
      name: 'Alex Morgan',
      title: 'Nutrition & Lifestyle Coach',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialties: ['Nutrition Planning', 'Weight Management', 'Lifestyle Coaching'],
      experience: '7 years',
      rating: 4.9,
      clients: 160,
      bio: 'Registered dietitian and lifestyle coach helping clients develop sustainable eating habits and healthy lifestyle changes for long-term success.',
      certifications: ['RD', 'Precision Nutrition', 'Behavior Change Specialist'],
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
    <section className="section-padding bg-cardDark">
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Meet Our Expert <span className="text-highlight">Trainers</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our certified fitness professionals are here to guide, motivate, and support you 
            every step of the way on your fitness journey.
          </p>
        </motion.div>

        {/* Trainers Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className="rounded-xl overflow-hidden shadow-xl group"
              style={{ backgroundColor: '#0F172B' }}
            >
              {/* Trainer Image */}
              <div className="relative overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold">{trainer.rating}</span>
                </div>
              </div>

              {/* Trainer Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-1">
                  {trainer.name}
                </h3>
                <p className="text-red-500 font-semibold mb-4">
                  {trainer.title}
                </p>
                
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  {trainer.bio}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                  <div>
                    <div className="flex items-center justify-center mb-1">
                      <Award className="w-4 h-4 text-accent" />
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {trainer.experience}
                    </div>
                    <div className="text-xs text-gray-400">Experience</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center mb-1">
                      <Users className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {trainer.clients}+
                    </div>
                    <div className="text-xs text-gray-400">Clients</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center mb-1">
                      <Calendar className="w-4 h-4 text-highlight" />
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Available
                    </div>
                    <div className="text-xs text-gray-400">Booking</div>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <div className="text-sm font-semibold text-white mb-2">Specialties:</div>
                  <div className="flex flex-wrap gap-2">
                    {trainer.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-slate-700 text-xs font-medium text-gray-200 rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Book Session Button */}
                <button className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors duration-300">
                  Book Session
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-white mb-8">
            Ready to work with one of our expert trainers?
          </p>
          <button className="btn-accent text-lg">
            Schedule Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Trainers;
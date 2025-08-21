import { motion } from 'framer-motion';
import { Clock, Users, MapPin, Calendar, Filter } from 'lucide-react';
import { useState } from 'react';

const ClassesSchedule = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const categories = ['All', 'Strength', 'Cardio', 'Yoga', 'HIIT', 'Dance', 'Aqua'];

  const classes = {
    Monday: [
      {
        name: 'Morning Yoga Flow',
        time: '6:00 AM - 7:00 AM',
        instructor: 'Emma Chen',
        category: 'Yoga',
        capacity: 20,
        booked: 15,
        level: 'All Levels',
        room: 'Studio A',
        description: 'Start your week with a gentle flow to energize your body and mind.',
      },
      {
        name: 'HIIT Bootcamp',
        time: '7:30 AM - 8:30 AM',
        instructor: 'Mike Rodriguez',
        category: 'HIIT',
        capacity: 15,
        booked: 12,
        level: 'Intermediate',
        room: 'Main Floor',
        description: 'High-intensity interval training to boost metabolism and build strength.',
      },
      {
        name: 'Strength & Conditioning',
        time: '6:00 PM - 7:00 PM',
        instructor: 'David Thompson',
        category: 'Strength',
        capacity: 12,
        booked: 8,
        level: 'Advanced',
        room: 'Weight Room',
        description: 'Build muscle and increase power with compound movements.',
      },
      {
        name: 'Zumba Dance Fitness',
        time: '7:30 PM - 8:30 PM',
        instructor: 'Lisa Park',
        category: 'Dance',
        capacity: 25,
        booked: 22,
        level: 'All Levels',
        room: 'Studio B',
        description: 'Fun, high-energy dance workout that feels like a party.',
      },
    ],
    Tuesday: [
      {
        name: 'Aqua Aerobics',
        time: '9:00 AM - 10:00 AM',
        instructor: 'Sarah Johnson',
        category: 'Aqua',
        capacity: 16,
        booked: 10,
        level: 'All Levels',
        room: 'Pool',
        description: 'Low-impact water workout perfect for all fitness levels.',
      },
      {
        name: 'Power Pilates',
        time: '12:00 PM - 1:00 PM',
        instructor: 'Emma Chen',
        category: 'Yoga',
        capacity: 18,
        booked: 14,
        level: 'Intermediate',
        room: 'Studio A',
        description: 'Core-focused Pilates class to improve strength and flexibility.',
      },
      {
        name: 'Cardio Kickboxing',
        time: '6:30 PM - 7:30 PM',
        instructor: 'Lisa Park',
        category: 'Cardio',
        capacity: 20,
        booked: 16,
        level: 'All Levels',
        room: 'Studio B',
        description: 'High-energy kickboxing workout for cardio and stress relief.',
      },
    ],
    Wednesday: [
      {
        name: 'Sunrise Yoga',
        time: '6:00 AM - 7:00 AM',
        instructor: 'Emma Chen',
        category: 'Yoga',
        capacity: 20,
        booked: 18,
        level: 'All Levels',
        room: 'Studio A',
        description: 'Peaceful morning practice to center yourself for the day.',
      },
      {
        name: 'Functional Training',
        time: '7:00 PM - 8:00 PM',
        instructor: 'Mike Rodriguez',
        category: 'Strength',
        capacity: 14,
        booked: 11,
        level: 'Intermediate',
        room: 'Functional Area',
        description: 'Real-world movement patterns to improve daily activities.',
      },
    ],
    Thursday: [
      {
        name: 'Spin Class',
        time: '6:30 AM - 7:30 AM',
        instructor: 'Sarah Johnson',
        category: 'Cardio',
        capacity: 20,
        booked: 17,
        level: 'All Levels',
        room: 'Spin Studio',
        description: 'High-energy cycling workout with motivating music.',
      },
      {
        name: 'Bodybuilding Focus',
        time: '7:00 PM - 8:00 PM',
        instructor: 'David Thompson',
        category: 'Strength',
        capacity: 10,
        booked: 7,
        level: 'Advanced',
        room: 'Weight Room',
        description: 'Targeted muscle building with advanced techniques.',
      },
    ],
    Friday: [
      {
        name: 'HIIT Circuit',
        time: '6:00 AM - 7:00 AM',
        instructor: 'Mike Rodriguez',
        category: 'HIIT',
        capacity: 16,
        booked: 13,
        level: 'Intermediate',
        room: 'Main Floor',
        description: 'End your week strong with intense circuit training.',
      },
      {
        name: 'Dance Cardio Party',
        time: '7:00 PM - 8:00 PM',
        instructor: 'Lisa Park',
        category: 'Dance',
        capacity: 25,
        booked: 23,
        level: 'All Levels',
        room: 'Studio B',
        description: 'Friday night dance party workout to celebrate the week.',
      },
    ],
    Saturday: [
      {
        name: 'Weekend Warrior Bootcamp',
        time: '9:00 AM - 10:30 AM',
        instructor: 'Mike Rodriguez',
        category: 'HIIT',
        capacity: 18,
        booked: 15,
        level: 'All Levels',
        room: 'Outdoor Area',
        description: 'Challenging outdoor bootcamp to start your weekend right.',
      },
      {
        name: 'Restorative Yoga',
        time: '4:00 PM - 5:30 PM',
        instructor: 'Emma Chen',
        category: 'Yoga',
        capacity: 15,
        booked: 12,
        level: 'All Levels',
        room: 'Studio A',
        description: 'Gentle, relaxing practice for recovery and stress relief.',
      },
    ],
    Sunday: [
      {
        name: 'Sunday Stretch & Flow',
        time: '10:00 AM - 11:00 AM',
        instructor: 'Emma Chen',
        category: 'Yoga',
        capacity: 20,
        booked: 16,
        level: 'All Levels',
        room: 'Studio A',
        description: 'Gentle stretching and flow to prepare for the week ahead.',
      },
      {
        name: 'Aqua Fitness',
        time: '2:00 PM - 3:00 PM',
        instructor: 'Sarah Johnson',
        category: 'Aqua',
        capacity: 16,
        booked: 9,
        level: 'All Levels',
        room: 'Pool',
        description: 'Fun water workout perfect for active recovery.',
      },
    ],
  };

  const filteredClasses = selectedCategory === 'All' 
    ? classes[selectedDay] 
    : classes[selectedDay]?.filter(cls => cls.category === selectedCategory) || [];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-secondary text-white';
      case 'Intermediate': return 'bg-highlight text-textDark';
      case 'Advanced': return 'bg-attention text-white';
      default: return 'bg-primary text-white';
    }
  };

  const getCapacityColor = (booked, capacity) => {
    const percentage = (booked / capacity) * 100;
    if (percentage >= 90) return 'text-attention';
    if (percentage >= 70) return 'text-highlight';
    return 'text-secondary';
  };

  return (
    <section className="section-padding" style={{ backgroundColor: '#0F172B' }}>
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
            Classes & <span className="text-gradient">Schedule</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join our diverse range of fitness classes led by expert instructors. 
            Find the perfect workout for your schedule and fitness level.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          {/* Day Filter */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Select Day
            </h3>
            <div className="flex flex-wrap gap-2">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedDay === day
                      ? 'bg-primary text-white shadow-lg'
                      : 'text-white hover:bg-primary hover:text-white'
                  }`}
                  style={{
                    backgroundColor: selectedDay === day ? undefined : '#FF5F00'
                  }}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filter by Category
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-accent text-white shadow-lg'
                      : 'text-white hover:bg-accent hover:text-white'
                  }`}
                  style={{
                    backgroundColor: selectedCategory === category ? undefined : '#FF5F00'
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Classes Grid */}
        <motion.div
          key={`${selectedDay}-${selectedCategory}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {filteredClasses.map((classItem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer rounded-2xl p-6 shadow-lg border border-gray-600"
              style={{ backgroundColor: '#0F172B' }}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-textDark group-hover:text-primary transition-colors duration-300">
                    {classItem.name}
                  </h3>
                  <p className="text-white">with {classItem.instructor}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(classItem.level)}`}>
                  {classItem.level}
                </span>
              </div>

              <p className="text-white mb-4">{classItem.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <Clock className="w-4 h-4" />
                  {classItem.time}
                </div>
                <div className="flex items-center gap-2 text-sm text-white">
                  <MapPin className="w-4 h-4" />
                  {classItem.room}
                </div>
                <div className={`flex items-center gap-2 text-sm ${getCapacityColor(classItem.booked, classItem.capacity)}`}>
                  <Users className="w-4 h-4" />
                  {classItem.booked}/{classItem.capacity} spots
                </div>
                <div className="text-sm">
                  <span className="px-2 py-1 bg-gray-700 rounded-full text-white">
                    {classItem.category}
                  </span>
                </div>
              </div>

              {/* Capacity Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-white mb-1">
                  <span>Capacity</span>
                  <span>{Math.round((classItem.booked / classItem.capacity) * 100)}% full</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      (classItem.booked / classItem.capacity) >= 0.9 ? 'bg-attention' :
                      (classItem.booked / classItem.capacity) >= 0.7 ? 'bg-highlight' : 'bg-secondary'
                    }`}
                    style={{ width: `${(classItem.booked / classItem.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Book Button */}
              <button 
                className={`w-full py-2 rounded-lg font-semibold transition-all duration-300 ${
                  classItem.booked >= classItem.capacity
                    ? 'bg-gray-300 text-white cursor-not-allowed'
                    : 'bg-primary text-white hover:bg-blue-700'
                }`}
                disabled={classItem.booked >= classItem.capacity}
              >
                {classItem.booked >= classItem.capacity ? 'Class Full' : 'Reserve Spot'}
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* No Classes Message */}
        {filteredClasses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-white text-lg">
              No classes found for {selectedDay} in the {selectedCategory} category.
            </p>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-white mb-8">
            Can't find a class that fits your schedule?
          </p>
          <button className="btn-accent text-lg">
            Request Custom Class
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ClassesSchedule;
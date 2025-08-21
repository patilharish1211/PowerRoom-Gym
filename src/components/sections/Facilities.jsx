import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Clock, Wifi, Car } from 'lucide-react';
import { useState } from 'react';

const Facilities = () => {
  const [currentImage, setCurrentImage] = useState(0);

  const facilities = [
    {
      title: 'Modern Cardio Zone',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'State-of-the-art treadmills, ellipticals, and bikes with entertainment systems.',
    },
    {
      title: 'Strength Training Area',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Complete range of free weights, machines, and functional training equipment.',
    },
    {
      title: 'Group Fitness Studio',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Spacious studio for yoga, pilates, dance, and high-intensity group classes.',
    },
    {
      title: 'Swimming Pool',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '25-meter lap pool perfect for swimming workouts and aqua fitness classes.',
    },
    {
      title: 'Recovery Zone',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Sauna, steam room, and massage therapy area for post-workout recovery.',
    },
    {
      title: 'Locker Rooms',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Clean, spacious locker rooms with showers and premium amenities.',
    },
  ];

  const amenities = [
    { icon: MapPin, title: 'Prime Location', description: 'Easily accessible downtown location' },
    { icon: Clock, title: '24/7 Access', description: 'Work out anytime that suits you' },
    { icon: Wifi, title: 'Free WiFi', description: 'Stay connected during your workout' },
    { icon: Car, title: 'Free Parking', description: 'Ample parking space available' },
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % facilities.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + facilities.length) % facilities.length);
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
            World-Class <span className="text-gradient">Facilities</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience fitness like never before in our premium facilities equipped with 
            the latest technology and designed for your comfort and success.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <motion.img
                key={currentImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                src={facilities[currentImage].image}
                alt={facilities[currentImage].title}
                className="w-full h-[500px] object-cover"
              />
              
              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6 text-slate-900" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6 text-slate-900" />
              </button>

              {/* Image Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {facilities[currentImage].title}
                </h3>
                <p className="text-gray-200">
                  {facilities[currentImage].description}
                </p>
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex gap-2 mt-4 overflow-x-auto">
              {facilities.map((facility, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    index === currentImage ? 'border-red-500' : 'border-transparent'
                  }`}
                >
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Facilities List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
                Everything You Need for Success
              </h3>
              <p className="text-gray-300 text-lg mb-8">
                Our facility spans over 15,000 square feet of premium fitness space, 
                featuring the latest equipment and amenities to support your fitness journey.
              </p>
            </div>

            {/* Amenities Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {amenities.map((amenity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-white/5 transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <amenity.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      {amenity.title}
                    </h4>
                    <p className="text-gray-300 text-sm">
                      {amenity.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="pt-6"
            >
              <button className="btn-primary">
                Schedule a Tour
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Facilities;
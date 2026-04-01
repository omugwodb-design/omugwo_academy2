import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Baby, Users, Star, Heart, Gift } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const courses = [
  {
    id: 'moms',
    title: 'Moms Course',
    subtitle: 'The Postpartum Masterclass',
    description: 'Curated expertise for the modern mother. A refined approach to healing and wellness covering recovery, nutrition, and baby care basics.',
    price: '₦49,000',
    originalPrice: '₦129,000',
    duration: '12 Hours',
    lessons: '16 Lessons',
    image: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800',
    icon: Baby,
    color: 'from-rose-400 to-rose-600',
    route: '/courses/moms'
  },
  {
    id: 'dads',
    title: 'Dads Course',
    subtitle: 'Partner Support Masterclass',
    description: 'Essential knowledge for fathers and partners to provide meaningful support during the postpartum journey and early parenthood.',
    price: '₦39,000',
    originalPrice: '₦89,000',
    duration: '8 Hours',
    lessons: '12 Lessons',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800',
    icon: Users,
    color: 'from-blue-400 to-blue-600',
    route: '/courses/dads'
  },
  {
    id: 'essential',
    title: 'Essential Course',
    subtitle: 'The First 100 Days Guide',
    description: 'The foundational knowledge every parent needs. Comprehensive essentials covering the critical first 100 days of parenthood.',
    price: '₦29,000',
    originalPrice: '₦69,000',
    duration: '6 Hours',
    lessons: '10 Lessons',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800',
    icon: Star,
    color: 'from-amber-400 to-amber-600',
    route: '/courses/essential'
  },
  {
    id: 'free-mini',
    title: 'Free Mini Course',
    subtitle: 'Introduction to Omugwo',
    description: 'Your complimentary introduction to the Omugwo Academy approach. Perfect for understanding our philosophy and methodology.',
    price: 'FREE',
    originalPrice: '',
    duration: '35 Mins',
    lessons: '5 Lessons',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=800',
    icon: Gift,
    color: 'from-emerald-400 to-emerald-600',
    route: '/courses/free-mini'
  }
];

export const CoursesLanding: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Hero Section */}
      <div className="relative bg-[#2C2C2C] text-white py-24 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#D4AF37] tracking-[0.4em] text-xs uppercase mb-4 block font-sans">The Signature Collection</span>
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide">
              Our <span className="italic font-serif">Courses</span>
            </h1>
            <p className="text-white/70 font-sans font-light max-w-2xl mx-auto text-lg">
              Evidence-based learning modules for the modern African parent. 
              Choose your path to confident parenthood.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FDFBF7] to-transparent" />
      </div>

      {/* Course Cards Grid */}
      <div className="max-w-7xl mx-auto px-8 py-16 -mt-16 relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course, index) => {
            const Icon = course.icon;
            const isFree = course.price === 'FREE';
            
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-[#EAEAEA]"
              >
                {/* Image Section */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className={`absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-br ${course.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  {isFree && (
                    <div className="absolute top-4 left-4 bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      Free Access
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <span className="text-[#D4AF37] text-xs uppercase tracking-[0.2em] font-sans font-medium">
                    {course.subtitle}
                  </span>
                  <h3 className="text-2xl font-light mt-2 mb-4 text-[#2C2C2C]">
                    {course.title}
                  </h3>
                  <p className="text-gray-500 font-sans font-light text-sm leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Course Meta */}
                  <div className="flex items-center gap-4 text-xs text-gray-400 font-sans mb-6">
                    <span className="flex items-center gap-1">
                      <Heart size={12} /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {course.lessons}
                    </span>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-6 border-t border-[#EAEAEA]">
                    <div className="flex items-baseline gap-2">
                      {course.originalPrice && (
                        <span className="text-gray-400 text-sm line-through font-light">
                          {course.originalPrice}
                        </span>
                      )}
                      <span className={`text-2xl font-light ${isFree ? 'text-emerald-600' : 'text-[#2C2C2C]'}`}>
                        {course.price}
                      </span>
                    </div>
                    <button 
                      onClick={() => navigate(course.route)}
                      className="group/btn flex items-center gap-2 bg-[#2C2C2C] text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-black transition-all"
                    >
                      {isFree ? 'Get Access' : 'View Course'}
                      <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto px-8 py-16 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#2C2C2C] text-white rounded-3xl p-12"
        >
          <Heart className="w-8 h-8 mx-auto text-[#D4AF37] mb-6" />
          <h2 className="text-3xl font-light mb-4">Not sure which course is right for you?</h2>
          <p className="text-white/70 font-sans font-light mb-8 max-w-lg mx-auto">
            Start with our Free Mini Course to experience the Omugwo Academy approach, 
            or contact us for personalized guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/courses/free-mini')}
              className="bg-white text-[#2C2C2C] px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Start Free Mini Course
            </button>
            <button 
              onClick={() => navigate('/contact')}
              className="border border-white/30 text-white px-8 py-4 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

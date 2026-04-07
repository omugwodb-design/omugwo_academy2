import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart, Users, BookOpen, Clock, FileText, Star,
  CheckCircle, ArrowRight, Filter, Search, GraduationCap,
  Play, Sparkles, TrendingUp, Award, Zap
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { CourseCard } from '../components/ui/CourseCard';
import { supabase } from '../lib/supabase';
import { cn } from '../lib/utils';

export const Courses: React.FC = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('is_published', true);

      if (error) throw error;

      // Transform data to match UI expectations if necessary
      const transformedCourses = data.map(course => {
        const instructor = { name: 'Omugwo Academy', avatar: '' };
        const fallbackImage = "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800";
        const thumbnail = typeof course.thumbnail_url === 'string' ? course.thumbnail_url.trim() : '';

        return {
          ...course,
          image: thumbnail ? thumbnail : fallbackImage,
          rating: course.rating || 4.8,
          rating_count: course.rating_count || 0,
          students: course.student_count || 0,
          student_count: course.student_count || 0,
          tags: course.tags || '',
          icon: GraduationCap,
          lessons: 0,
          instructor,
        };
      });

      setCourses(transformedCourses);
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'moms', label: 'For Moms' },
    { id: 'dads', label: 'For Dads' },
    { id: 'essential', label: 'Essential' },
    { id: 'free', label: 'Free' },
  ];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-6">Our Courses</Badge>
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-gray-900">
              Expert-Led Postnatal Education
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Comprehensive courses designed by medical professionals, tailored for African families.
              Learn at your own pace with lifetime access.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 border-b border-gray-100 sticky top-16 bg-white z-30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
            <div className="w-full md:w-72">
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="w-5 h-5" />}
                className="py-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No courses found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course, index) => (
                <CourseCard 
                  key={course.id} 
                  id={course.id}
                  title={course.title}
                  description={course.description}
                  shortDescription={course.shortDescription}
                  image={course.image}
                  price={course.price}
                  category={course.category}
                  rating={course.rating}
                  students={course.students}
                  difficulty_level={course.difficulty_level}
                  instructor={course.instructor}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-black text-gray-900 mb-4">
              What's Included in Every Course
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: 'Video Lessons', desc: 'HD quality with transcripts' },
              { icon: FileText, title: 'Resources', desc: 'Downloadable guides & checklists' },
              { icon: Users, title: 'Community', desc: 'Private support groups' },
              { icon: CheckCircle, title: 'Certificate', desc: 'Shareable completion badge' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary-600">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-black mb-4">Not Sure Where to Start?</h2>
          <p className="text-primary-100 mb-8">
            Take our free mini-course to get a taste of what Omugwo Academy offers,
            or book a consultation to discuss your specific needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/courses/free-mini-course">
              <Button variant="secondary">Start Free Course</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                Book Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

/**
 * Interactive Course Showcase Page
 * Displays all 11 cinematic courses with previews, features, and access
 */

import React, { useState } from 'react';
import { 
  Play, 
  Clock, 
  Zap, 
  Star, 
  ChevronRight,
  BookOpen,
  Heart,
  Users,
  Baby,
  Sparkles,
  Home,
  Brain,
  Utensils,
  Shield,
  Box,
  Grid as GridIcon,
} from 'lucide-react';
import { INTERACTIVE_COURSES } from '../core/lms/lesson-blocks/templates/course-registry';
import { InteractiveLesson } from '../core/lms/lesson-blocks/scene-types';

interface CourseCardProps {
  course: InteractiveLesson;
  icon: React.ReactNode;
  gradient: string;
  onPreview: () => void;
  onStart: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, icon, gradient, onPreview, onStart }) => {
  const sceneCount = course.scenes?.length || 0;
  const estimatedTime = course.metadata?.duration || 60;

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Gradient Header */}
      <div className={`h-48 ${gradient} p-6 flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors" />
        <div className="relative z-10 text-white">
          {icon}
        </div>
        {/* Floating badge */}
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs font-semibold">
          {sceneCount} Scenes
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {course.description}
        </p>

        {/* Metadata */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{estimatedTime} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>High Interaction</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {course.metadata?.tags?.slice(0, 3).map((tag: string) => (
            <span 
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={onPreview}
            className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={onStart}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            Start Course
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const CourseShowcase: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const courseConfigs = [
    {
      id: 'first-night-home',
      icon: <Home className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-indigo-600 to-pink-600',
    },
    {
      id: 'forty-day-recovery',
      icon: <Sparkles className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-purple-600 to-indigo-600',
    },
    {
      id: 'breastfeeding-mastery',
      icon: <Heart className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-pink-600 to-rose-600',
    },
    {
      id: 'babys-first-week',
      icon: <Baby className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-blue-600 to-cyan-600',
    },
    {
      id: 'mothers-healing-sanctuary',
      icon: <Sparkles className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-pink-500 to-purple-500',
    },
    {
      id: 'newborn-care-academy',
      icon: <Shield className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-green-600 to-emerald-600',
    },
    {
      id: 'postpartum-nutrition',
      icon: <Utensils className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-orange-600 to-amber-600',
    },
    {
      id: 'mental-wellness-journey',
      icon: <Brain className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-indigo-600 to-purple-600',
    },
    {
      id: 'partner-support-system',
      icon: <Users className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-blue-600 to-indigo-600',
    },
    {
      id: '3d-nursery-experience',
      icon: <Box className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-amber-600 to-orange-600',
    },
    {
      id: 'interactive-blocks-showcase',
      icon: <GridIcon className="w-16 h-16" />,
      gradient: 'bg-gradient-to-br from-violet-600 to-purple-600',
    },
  ];

  const handlePreview = (courseId: string) => {
    console.log('Preview course:', courseId);
    // Navigate to preview page
  };

  const handleStart = (courseId: string) => {
    console.log('Start course:', courseId);
    // Navigate to course viewer
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-8 h-8 text-yellow-300" />
              <span className="text-yellow-300 font-semibold text-lg">11 Cinematic Courses</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Interactive Learning<br />Experiences
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Immersive, story-driven courses that transform how you learn about postpartum care, 
              infant health, and early parenting.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                <span>70+ Interactive Scenes</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                <span>100+ Interactive Elements</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>700+ Minutes of Content</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-indigo-600 mb-2">11</div>
            <div className="text-gray-600 font-medium">Complete Courses</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">70+</div>
            <div className="text-gray-600 font-medium">Interactive Scenes</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-pink-600 mb-2">100+</div>
            <div className="text-gray-600 font-medium">Interactive Blocks</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">700+</div>
            <div className="text-gray-600 font-medium">Minutes of Learning</div>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Our Course Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Each course is a complete cinematic experience, designed to educate, inspire, 
            and empower you on your parenting journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courseConfigs.map((config) => {
            const course = INTERACTIVE_COURSES[config.id];
            if (!course) return null;

            return (
              <CourseCard
                key={config.id}
                course={course}
                icon={config.icon}
                gradient={config.gradient}
                onPreview={() => handlePreview(config.id)}
                onStart={() => handleStart(config.id)}
              />
            );
          })}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why These Courses Are Different
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Not just videos or text—fully immersive learning experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cinematic Quality</h3>
              <p className="text-gray-600">
                Beautiful visuals, smooth transitions, and professional design throughout
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Highly Interactive</h3>
              <p className="text-gray-600">
                Hotspots, scenarios, simulations, and hands-on practice throughout
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Emotionally Intelligent</h3>
              <p className="text-gray-600">
                Compassionate, supportive content that honors your experience
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Evidence-Based</h3>
              <p className="text-gray-600">
                Medically accurate, current research, expert-reviewed content
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Culturally Rooted</h3>
              <p className="text-gray-600">
                Honors Omugwo traditions while embracing modern science
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Comprehensive</h3>
              <p className="text-gray-600">
                Complete learning journeys, not just isolated lessons
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Begin Your Learning Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Start with any course that speaks to you. Each one is a complete, 
            transformative experience.
          </p>
          <button className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl">
            Browse All Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseShowcase;

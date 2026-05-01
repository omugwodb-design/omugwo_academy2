import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, ChevronDown, Heart, BookOpen, Users,
  GraduationCap, MessageCircle, Calendar, User, LogOut, Settings,
  Sparkles, TrendingUp, Crown, Play, ArrowRight,
  Star, FileText, Tag
} from 'lucide-react';
import { Button } from '../ui/Button';
import { BrandLogo } from '../branding/BrandLogo';
import { useAuthStore } from '../../stores/authStore';
import { supabase } from '../../lib/supabase';
import { cn } from '../../lib/utils';
import { NotificationBell } from '../notifications/NotificationBell';
import * as Lucide from 'lucide-react';

interface LearningPathMenuItem {
  id: string;
  title: string;
  slug: string;
  icon: string;
}

interface CourseMenuItem {
  id: string;
  title: string;
  thumbnail_url: string | null;
  price: number;
  category: string;
  difficulty_level: string;
  is_featured?: boolean;
}

const staticNavItems = [
  {
    label: 'Community',
    href: '/community',
    children: [
      { label: 'Discussion Spaces', href: '/community', icon: MessageCircle, desc: 'Connect with other parents' },
    ],
  },
  { label: 'Service', href: '/service' },
  { label: 'Webinars', href: '/webinars' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Meet Us', href: '/meet-us' },
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [courses, setCourses] = useState<CourseMenuItem[]>([]);
  const [learningPaths, setLearningPaths] = useState<LearningPathMenuItem[]>([]);
  const [featuredWebinar, setFeaturedWebinar] = useState<any>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();

  // Fetch courses and learning paths for mega menu
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: pathData } = await supabase.from('learning_paths').select('*').eq('is_active', true).order('sort_order');
        const { data: courseData } = await supabase.from('courses').select('id, title, thumbnail_url, price, category, difficulty_level, is_featured').eq('is_published', true).eq('is_featured', true).limit(3);
        const { data: webinarData, error: webinarError } = await supabase.from('webinars').select('*').eq('is_featured_in_menu', true).maybeSingle();
        
        if (webinarError) console.warn('Webinar featured column missing:', webinarError);

        setLearningPaths(pathData || []);
        setCourses(courseData || []);
        
        // Featured Webinar (Robust check)
        if (webinarData) {
          setFeaturedWebinar(webinarData);
        }
      } catch (err) {
        console.error('Error fetching menu data:', err);
      }
    };
    fetchData();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeDropdown) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [activeDropdown]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white shadow-soft py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <BrandLogo className="group-hover:scale-[1.02] transition-transform" />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Courses Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('Courses')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to="/courses"
                className={cn(
                  'flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-xl transition-all',
                  location.pathname.startsWith('/courses')
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                )}
              >
                Courses
                <ChevronDown
                  className={cn(
                    'w-4 h-4 transition-transform',
                    activeDropdown === 'Courses' && 'rotate-180'
                  )}
                />
              </Link>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {activeDropdown === 'Courses' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[720px] bg-white rounded-[2rem] shadow-[0_32px_120px_-20px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden z-50 flex"
                  >
                    {/* Left Sidebar: Categories */}
                    <div className="w-[280px] bg-gray-50 border-r border-gray-100 p-6 flex flex-col gap-6">
                      <div>
                        <div className="space-y-0.5">
                          {learningPaths.map((path) => {
                            const IconComponent = (Lucide as any)[path.icon || 'GraduationCap'] || Lucide.GraduationCap;
                            return (
                              <button 
                                key={path.id}
                                onClick={() => {
                                  navigate(`/learning-paths/${path.slug}`);
                                  setActiveDropdown(null);
                                }}
                                className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-white hover:shadow-sm transition-all group text-left"
                              >
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary-50/50 group-hover:bg-primary-100 transition-colors">
                                  <IconComponent className="w-4 h-4 text-primary-600" />
                                </div>
                                <span className="text-xs font-bold text-gray-600 group-hover:text-primary-600 transition-colors uppercase tracking-tight line-clamp-1">{path.title}</span>
                              </button>
                            );
                          })}
                          {learningPaths.length === 0 && (
                             <div className="p-4 text-center">
                               <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">No Paths Yet</p>
                             </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-auto">
                        <div className="p-5 rounded-2xl bg-gray-900 text-white relative overflow-hidden group/featured">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                          <h4 className="text-[9px] font-black text-primary-400 uppercase tracking-widest mb-1">Live Training</h4>
                          <p className="font-bold text-xs mb-3 leading-tight text-gray-100 line-clamp-2">
                            {featuredWebinar?.title || 'Mastering Traditional Recovery'}
                          </p>
                          <Link 
                            to={featuredWebinar ? `/webinars/${featuredWebinar.id}` : '/webinars'}
                            onClick={() => setActiveDropdown(null)}
                            className="inline-flex items-center gap-1.5 text-[10px] font-black bg-white text-gray-900 px-3 py-1.5 rounded-lg hover:bg-primary-50 transition-colors"
                          >
                            {featuredWebinar?.status === 'live' ? 'JOIN NOW' : 'LEARN MORE'} <Play className="w-2.5 h-2.5 fill-current" />
                          </Link>
                        </div>
                      </div>
                    </div>
                    
                    {/* Right Content: Compact Grid */}
                    <div className="flex-1 p-6 flex flex-col">
                      <div className="flex items-center justify-between mb-5">
                        <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest opacity-80">Featured Courses</h3>
                        <Link to="/courses" className="text-[11px] font-black text-primary-600 hover:text-primary-700 flex items-center gap-1 group/all uppercase tracking-wider">
                          All Courses <ArrowRight className="w-3 h-3 group-hover/all:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {courses.length > 0 ? (
                          courses.slice(0, 4).map((course) => (
                            <Link
                              key={course.id}
                              to={`/courses/${course.id}`}
                              className="group flex gap-3 p-2.5 rounded-2xl border border-gray-50 hover:border-primary-100 hover:bg-primary-50/30 transition-all duration-300"
                              onClick={() => setActiveDropdown(null)}
                            >
                              <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                                {course.thumbnail_url ? (
                                  <img src={course.thumbnail_url} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                ) : (
                                  <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                                    <GraduationCap className="w-6 h-6 text-gray-300" />
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col justify-center min-w-0">
                                <h4 className="font-bold text-gray-900 text-[11px] leading-tight line-clamp-2 group-hover:text-primary-600 transition-colors mb-1 uppercase tracking-tight">
                                  {course.title}
                                </h4>
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-black text-primary-600 font-sans">
                                    {course.price > 0 ? `₦${course.price.toLocaleString()}` : 'FREE'}
                                  </span>
                                </div>
                              </div>
                            </Link>
                          ))
                        ) : (
                          <div className="col-span-2 py-10 text-center">
                            <p className="text-gray-400 text-[11px] font-bold uppercase tracking-widest">New Content Coming Soon</p>
                          </div>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <div className="flex -space-x-1.5">
                              {[1,2,3].map(i => (
                                <img key={i} src={`https://ui-avatars.com/api/?name=User${i}&background=random&size=100`} className="w-5 h-5 rounded-full border-2 border-white" alt="" />
                              ))}
                            </div>
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">2.4k+ Learning</span>
                         </div>
                         <Link to="/courses?filter=popular" className="text-[10px] font-black text-gray-400 hover:text-primary-600 transition-colors uppercase tracking-widest">Most Popular</Link>
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
              </div>

            {/* Other Nav Items */}

            {staticNavItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.href}
                  className={cn(
                    'flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-xl transition-all',
                    location.pathname.startsWith(item.href)
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 transition-transform',
                        activeDropdown === item.label && 'rotate-180'
                      )}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors group"
                        >
                          <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                            <child.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{child.label}</p>
                            <p className="text-xs text-gray-500">{child.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right Side – Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm">Dashboard</Button>
                </Link>
                <NotificationBell />
                {/* User avatar with hover dropdown */}
                <div className="relative">
                  <button 
                    className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm hover:bg-primary-700 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDropdown(activeDropdown === 'profile' ? null : 'profile');
                    }}
                  >
                    {user?.fullName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || <User className="w-4 h-4" />}
                  </button>
                  <AnimatePresence>
                    {activeDropdown === 'profile' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50"
                        onClick={(e) => e.stopPropagation()}
                        onMouseEnter={() => setActiveDropdown('profile')}
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <div className="px-3 py-2 border-b border-gray-100 mb-1">
                          <p className="text-sm font-semibold text-gray-900 truncate">{user?.fullName || 'User'}</p>
                          <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                        <Link 
                          to="/dashboard" 
                          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-xl"
                          onClick={() => setActiveDropdown(null)}
                        >
                          <User className="w-4 h-4" /> My Dashboard
                        </Link>
                        <Link 
                          to="/admin/settings" 
                          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-xl"
                          onClick={() => setActiveDropdown(null)}
                        >
                          <Settings className="w-4 h-4" /> Settings
                        </Link>
                        {(user?.role === 'admin' || user?.role === 'super_admin') && (
                          <Link 
                            to="/admin" 
                            className="flex items-center gap-2 px-3 py-2 text-sm text-purple-700 hover:bg-purple-50 rounded-xl"
                            onClick={() => setActiveDropdown(null)}
                          >
                            <GraduationCap className="w-4 h-4" /> Admin Dashboard
                          </Link>
                        )}
                        <button 
                          onClick={() => {
                            handleSignOut();
                            setActiveDropdown(null);
                          }} 
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl"
                        >
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link to="/courses">
                  <Button size="sm">Explore Courses</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4 border-t border-gray-100"
            >
              <nav className="flex flex-col gap-1 pt-4">
                {/* Mobile Courses Link */}
                <Link
                  to="/courses"
                  className="flex items-center justify-between px-4 py-3 text-gray-700 font-semibold rounded-xl hover:bg-gray-50"
                >
                  Courses
                  <ChevronDown className="w-4 h-4" />
                </Link>
                
                {/* Mobile Course List */}
                <div className="pl-4 space-y-1">
                  {courses.slice(0, 4).map((course) => (
                    <Link
                      key={course.id}
                      to={`/courses/${course.id}`}
                      className="flex items-center gap-2 px-4 py-2 text-gray-600 text-sm rounded-lg hover:bg-gray-50"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Star className={`w-4 h-4 ${course.is_featured ? 'fill-current' : ''}`} />
                      <span className="truncate">{course.title}</span>
                    </Link>
                  ))}
                </div>
                
                {/* Other Mobile Nav Items */}
                {staticNavItems.map((item) => (
                  <div key={item.label}>
                    <Link
                      to={item.href}
                      className="flex items-center justify-between px-4 py-3 text-gray-700 font-semibold rounded-xl hover:bg-gray-50"
                    >
                      {item.label}
                      {item.children && <ChevronDown className="w-4 h-4" />}
                    </Link>
                  </div>
                ))}
                <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100 px-4">
                  {isAuthenticated ? (
                    <div className="flex flex-col gap-3">
                      <Link to="/dashboard" className="w-full">
                        <Button variant="secondary" className="w-full">Dashboard</Button>
                      </Link>
                      <Link to="/admin/settings" className="w-full">
                        <Button variant="ghost" className="w-full">Settings</Button>
                      </Link>
                      <div className="px-2 py-2 bg-gray-50 rounded-xl">
                        <p className="text-sm font-semibold text-gray-700">{user?.fullName || 'User'}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center justify-center gap-2 py-2 text-sm text-red-600 font-semibold hover:bg-red-50 rounded-xl transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  ) : (
                    <>
                      <Link to="/login">
                        <Button variant="secondary" className="w-full">Sign In</Button>
                      </Link>
                      <Link to="/courses">
                        <Button className="w-full">Explore Courses</Button>
                      </Link>
                    </>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

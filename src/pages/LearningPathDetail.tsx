import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  GraduationCap, Clock, BookOpen, ChevronRight, 
  ArrowLeft, Star, Play, CheckCircle2, Lock,
  Share2, Heart, Award, Sparkles, TrendingUp
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { getLearningPathBySlug, getUserEnrollments } from '../core/lms/lms-service';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';
import * as Lucide from 'lucide-react';

export const LearningPathDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  
  const [path, setPath] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userEnrollments, setUserEnrollments] = useState<any[]>([]);

  useEffect(() => {
    if (slug) {
      fetchPathData();
    }
  }, [slug]);

  const fetchPathData = async () => {
    try {
      setIsLoading(true);
      const data = await getLearningPathBySlug(slug!);
      setPath(data);
      
      if (user) {
        const enrollments = await getUserEnrollments(user.id);
        setUserEnrollments(enrollments);
      }
    } catch (err) {
      console.error('Error fetching learning path:', err);
      toast.error('Failed to load learning path');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!path) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950">
        <GraduationCap className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Learning Path Not Found</h2>
        <Button onClick={() => navigate('/courses')}>Back to Courses</Button>
      </div>
    );
  }

  const IconComponent = (Lucide as any)[path.icon || 'GraduationCap'] || Lucide.GraduationCap;
  
  // Calculate stats
  const totalCourses = path.courses?.length || 0;
  const enrolledCourses = path.courses?.filter((c: any) => 
    userEnrollments.some(e => e.course_id === c.id)
  ).length || 0;
  const completedCourses = path.courses?.filter((c: any) => 
    userEnrollments.some(e => e.course_id === c.id && e.status === 'completed')
  ).length || 0;
  const progressPercentage = totalCourses > 0 ? (completedCourses / totalCourses) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-24 pb-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 py-16 relative">
          <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary-600 transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to All Courses
          </Link>
          
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 rounded-2xl text-primary-600 dark:text-primary-400">
                <IconComponent className="w-5 h-5" />
                <span className="text-xs font-black uppercase tracking-widest">Learning Path</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.1]">
                {path.title}
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
                {path.description || "Master this domain with a carefully curated sequence of premium courses designed to take you from beginner to expert level."}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-5 py-3 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                  <BookOpen className="w-5 h-5 text-primary-500" />
                  <span className="text-sm font-black text-gray-900 dark:text-white">{totalCourses} Courses</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-5 py-3 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-black text-gray-900 dark:text-white">Expert Certification</span>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-5 py-3 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-black text-gray-900 dark:text-white">Career Growth</span>
                </div>
              </div>
            </div>
            
            {/* Progress Card */}
            {user && totalCourses > 0 && (
              <div className="w-full lg:w-96">
                <Card className="p-8 border-2 border-primary-100 dark:border-primary-900/30 shadow-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                  
                  <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">Your Progress</h3>
                  
                  <div className="space-y-6">
                    <div className="relative pt-1">
                      <div className="flex mb-2 items-center justify-between">
                        <div>
                          <span className="text-[10px] font-black inline-block py-1 px-2 uppercase rounded-full text-primary-600 bg-primary-100 dark:bg-primary-900/40">
                            {completedCourses} / {totalCourses} Completed
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-black inline-block text-primary-600">
                            {Math.round(progressPercentage)}%
                          </span>
                        </div>
                      </div>
                      <div className="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-gray-100 dark:bg-gray-700">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercentage}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-600 transition-all duration-1000"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 font-bold">Courses Enrolled</span>
                        <span className="font-black text-gray-900 dark:text-white">{enrolledCourses}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 font-bold">Certification Status</span>
                        <span className="font-black text-amber-600 uppercase text-[10px]">
                          {progressPercentage >= 100 ? 'Unlocked' : 'In Progress'}
                        </span>
                      </div>
                    </div>
                    
                    <Button className="w-full h-14 text-md font-black group" size="lg">
                      {progressPercentage > 0 ? "CONTINUE LEARNING" : "START JOURNEY"}
                      <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Course List */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-10 w-1.5 bg-primary-600 rounded-full" />
          <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight uppercase">Path Curriculum</h2>
        </div>
        
        <div className="space-y-8">
          {path.courses?.map((course: any, index: number) => {
            const enrollment = userEnrollments.find(e => e.course_id === course.id);
            const isCompleted = enrollment?.status === 'completed';
            const isEnrolled = !!enrollment;
            
            return (
              <motion.div 
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                {/* Step Line */}
                {index < totalCourses - 1 && (
                  <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 -mb-8 z-0" />
                )}
                
                <div className="flex gap-8 items-start relative z-10">
                  <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 font-black text-xl border-4 transition-all duration-500",
                    isCompleted 
                      ? "bg-green-100 border-green-500 text-green-600 dark:bg-green-900/30 shadow-[0_0_20px_rgba(34,197,94,0.3)]" 
                      : isEnrolled
                        ? "bg-primary-100 border-primary-500 text-primary-600 dark:bg-primary-900/30"
                        : "bg-white border-gray-100 text-gray-300 dark:bg-gray-900 dark:border-gray-800"
                  )}>
                    {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : (index + 1)}
                  </div>
                  
                  <Link to={`/courses/${course.slug}`} className="flex-1">
                    <Card className={cn(
                      "p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center border-2 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1",
                      isCompleted ? "border-green-100 hover:border-green-200" : "border-gray-50 hover:border-primary-100"
                    )}>
                      <div className="w-full md:w-64 h-40 rounded-2xl overflow-hidden flex-shrink-0 relative">
                        <img 
                          src={course.thumbnail_url || 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=400'} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                          alt={course.title}
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Play className="w-12 h-12 text-white fill-current" />
                        </div>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="uppercase text-[9px] font-black tracking-widest">{course.category}</Badge>
                          <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <Clock className="w-3 h-3" />
                            12.5 Hours
                          </div>
                        </div>
                        
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight uppercase tracking-tight">
                          {course.title}
                        </h3>
                        
                        <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed">
                          {course.description || "Master the core principles of care and wellness with this signature advanced training course."}
                        </p>
                        
                        <div className="flex items-center justify-between pt-4">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-amber-500 fill-current" />
                              <span className="text-xs font-black text-gray-900 dark:text-white">4.9 (1.2k)</span>
                            </div>
                            <span className="text-lg font-black text-primary-600">
                              {course.price > 0 ? `₦${course.price.toLocaleString()}` : "FREE"}
                            </span>
                          </div>
                          
                          {isCompleted ? (
                            <div className="flex items-center gap-2 text-green-600 font-black text-sm uppercase tracking-widest">
                              <CheckCircle2 className="w-5 h-5" />
                              Completed
                            </div>
                          ) : (
                            <Button variant={isEnrolled ? "outline" : "default"} rounded="full" className="px-8 font-black text-xs uppercase tracking-widest">
                              {isEnrolled ? "CONTINUE" : "VIEW DETAILS"}
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Utils 
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

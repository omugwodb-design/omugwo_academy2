import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Play, Star, GraduationCap, ArrowRight, TrendingUp, Award, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useCartStore } from '../../stores/cartStore';

export interface CourseCardProps {
  id: string;
  title: string;
  description?: string;
  shortDescription?: string;
  image?: string;
  price?: number;
  category?: string;
  rating?: number;
  students?: number;
  difficulty_level?: string;
  instructor?: { name: string; avatar?: string };
  // Visual props
  index?: number;
  featured?: boolean;
  // Builder preview mode - disables enroll button
  isPreview?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  description,
  shortDescription,
  image,
  price = 0,
  category,
  rating = 4.8,
  students = 0,
  difficulty_level,
  instructor = { name: "Omugwo Academy" },
  index = 0,
  featured = false,
  isPreview = false
}) => {
  const navigate = useNavigate();
  const addCourse = useCartStore((s) => s.addCourse);

  const fallbackImage = "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800";
  const displayImage = typeof image === 'string' && image.trim() ? image : fallbackImage;
  const desc = shortDescription || (description ? description.substring(0, 100) : "");

  const handleEnroll = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Disable enroll action in preview/builder mode
    if (isPreview) return;
    addCourse(id);
    navigate(`/checkout/${id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      className="group h-full"
    >
      <Link to={`/courses/${id}`} className="block h-full outline-none">
        <div className={cn(
          "relative h-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] overflow-hidden transition-all duration-700",
          "border border-white/40 dark:border-gray-800/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]",
          "hover:shadow-[0_20px_40px_rgba(147,51,234,0.15)] hover:border-primary-200 dark:hover:border-primary-800",
          "hover:-translate-y-2 flex flex-col",
          featured && "ring-2 ring-primary-500 shadow-xl"
        )}>
          
          {/* Image Section */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-t-[2.5rem]">
            {/* Soft gradient overlay for luxury feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-90" />
            
            <img
              src={displayImage}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            
            {/* Top Badges */}
            <div className="absolute top-5 left-5 right-5 flex items-start justify-between z-20">
              <div className="flex flex-col gap-2">
                {price === 0 ? (
                  <span className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-400 to-emerald-500 text-white text-xs font-bold tracking-wide rounded-full shadow-lg flex items-center gap-1.5 backdrop-blur-md">
                    <Sparkles className="w-3.5 h-3.5" /> Free Access
                  </span>
                ) : (
                  <span className="px-3.5 py-1.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-xs font-bold tracking-wide rounded-full shadow-lg backdrop-blur-md">
                    Premium
                  </span>
                )}
                {category && (
                  <span className="px-3.5 py-1.5 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-medium tracking-wide rounded-full shadow-sm capitalize w-fit">
                    {category}
                  </span>
                )}
              </div>
              
              {featured && (
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
                  <Star className="w-5 h-5 fill-current text-warm-300" />
                </div>
              )}
            </div>
            
            {/* Interactive Play Button */}
            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-75">
              <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md border border-white/50 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:bg-white/40 hover:scale-110 transition-all cursor-pointer">
                <Play className="w-6 h-6 text-white ml-1.5" />
              </div>
            </div>
            
            {/* Bottom Info Overlay */}
            <div className="absolute bottom-5 left-5 right-5 z-20 flex justify-between items-end">
              <div className="flex items-center gap-1.5 pb-1">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-3.5 h-3.5",
                        i < Math.floor(rating) ? "text-warm-400 fill-warm-400" : "text-white/30"
                      )}
                    />
                  ))}
                </div>
                <span className="text-white/90 text-xs font-medium ml-1">({students})</span>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="p-6 md:p-8 flex flex-col flex-grow bg-white/50 dark:bg-gray-900/50">
            {/* Meta Tags */}
            <div className="flex items-center gap-4 mb-4 text-[0.65rem] uppercase tracking-wider font-bold text-primary-600/80 dark:text-primary-400/80">
              {difficulty_level && (
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {difficulty_level}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                Certificate
              </span>
            </div>
            
            {/* Title */}
            <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 leading-snug group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {title}
            </h3>
            
            {/* Description */}
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed flex-grow">
              {desc}
            </p>
            
            {/* Divider */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent mb-6" />
            
            {/* Footer */}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 flex items-center justify-center text-primary-700 dark:text-primary-300 ring-2 ring-white dark:ring-gray-900 shadow-sm">
                  {instructor?.avatar ? (
                    <img src={instructor.avatar} alt={instructor.name} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span className="text-xs font-bold leading-none">{instructor.name.charAt(0)}</span>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Instructor</span>
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{instructor.name}</span>
                </div>
              </div>
              
              <div className="flex items-center flex-row-reverse gap-3">
                {price === 0 ? (
                  <span className="text-lg font-display font-bold text-emerald-500">Free</span>
                ) : (
                  <span className="text-lg font-display font-bold text-gray-900 dark:text-white">
                    ₦{price.toLocaleString()}
                  </span>
                )}
                
                <button 
                  onClick={handleEnroll}
                  disabled={isPreview}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm",
                    isPreview 
                      ? "bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed" 
                      : "bg-gray-50 dark:bg-gray-800 text-primary-600 group-hover:bg-primary-600 group-hover:text-white"
                  )}
                >
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </Link>
    </motion.div>
  );
};

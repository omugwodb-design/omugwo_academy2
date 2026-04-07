import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Play, Star, GraduationCap, ArrowRight, TrendingUp, Award, Sparkles, Users } from 'lucide-react';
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
  rating_count?: number;
  students?: number;
  student_count?: number;
  tags?: string;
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
  isPreview = false,
  rating_count = 0,
  student_count = 0,
  tags = ""
}) => {
  const navigate = useNavigate();
  const addCourse = useCartStore((s) => s.addCourse);

  const fallbackImage = "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800";
  const displayImage = typeof image === 'string' && image.trim() ? image : fallbackImage;
  const desc = shortDescription || (description ? description.substring(0, 100) : "");

  // Use student_count overwrite if provided, otherwise use students prop
  const displayStudents = student_count > 0 ? student_count : students;
  const tagList = tags ? tags.split(',').map(t => t.trim()) : [];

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
      className="group h-full font-sans"
    >
      <Link to={`/courses/${id}`} className="block h-full outline-none">
        <div className={cn(
          "relative h-full bg-white dark:bg-gray-900 rounded-[2rem] overflow-hidden transition-all duration-500",
          "border border-gray-100 dark:border-gray-800 shadow-sm",
          "hover:shadow-xl hover:border-primary-100 dark:hover:border-primary-900",
          "hover:-translate-y-1 flex flex-col",
          featured && "ring-1 ring-primary-500 shadow-lg"
        )}>
          
          {/* Image Section */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={displayImage}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            
            {/* Top Badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-20">
              {price === 0 ? (
                <span className="px-2.5 py-1 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg">Free</span>
              ) : (
                <span className="px-2.5 py-1 bg-gray-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg">Premium</span>
              )}
              {category && (
                <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-gray-900 text-[10px] font-black uppercase tracking-widest rounded-lg shadow-sm">{category}</span>
              )}
            </div>
          </div>
          
          {/* Content Section */}
          <div className="p-6 flex flex-col flex-grow">
            {/* Real Tags / Meta */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {difficulty_level && (
                <span className="flex items-center gap-1 text-[9px] font-black text-primary-600 uppercase tracking-widest">
                  <TrendingUp className="w-3 h-3" />
                  {difficulty_level}
                </span>
              )}
              {tagList.slice(0, 2).map((tag, i) => (
                <span key={i} className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800 text-gray-400 text-[9px] font-bold uppercase tracking-tighter rounded">
                  {tag}
                </span>
              ))}
            </div>
            
            {/* Title - Luxurious Plain Font */}
            <h3 className="text-[1.15rem] font-sans font-semibold text-gray-900 dark:text-white mb-4 line-clamp-2 leading-[1.3] group-hover:text-primary-600 transition-colors tracking-tight">
              {title}
            </h3>
            
            {/* Bottom Info Row */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-amber-50 dark:bg-amber-900/20 rounded-md">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span className="text-[11px] font-black text-amber-700 dark:text-amber-400">{rating.toFixed(1)}</span>
                {rating_count > 0 && <span className="text-[10px] text-amber-600/60 dark:text-amber-400/40 font-bold">({rating_count})</span>}
              </div>
            </div>
            
            {/* Footer */}
            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-black text-[10px] uppercase shadow-sm">
                  {instructor?.name.charAt(0)}
                </div>
                <span className="text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest leading-none">{instructor?.name}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end">
                  <span className="text-[1.25rem] font-sans font-bold text-gray-900 dark:text-white tracking-tight">
                    {price === 0 ? 'FREE' : `₦${price.toLocaleString()}`}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gray-900 dark:bg-primary-600 text-white flex items-center justify-center group-hover:scale-110 transition-all shadow-lg active:scale-95">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </Link>
    </motion.div>
  );
};
;

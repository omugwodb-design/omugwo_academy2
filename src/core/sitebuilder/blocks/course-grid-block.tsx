import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../../lib/utils";
import { BlockComponentProps, PropSchema } from "../types";
import { Clock, Users, Star, BookOpen } from "lucide-react";
import { supabase } from "../../../lib/supabase";
import { getResponsiveGridClasses, useDevice } from "../device-context";
import { AnimationWrapper, animationSchemaFields, getAnimationConfig, sizingSchemaFields } from "./animation-wrapper";
import { CourseCard } from "../../../components/ui/CourseCard";

export const courseGridBlockSchema: PropSchema[] = [
  {
    name: "mode",
    label: "Mode",
    type: "select",
    options: [
      { label: "Static (manual)", value: "static" },
      { label: "Dynamic (from courses)", value: "dynamic" },
    ],
    group: "Data"
  },
  {
    name: "badgeText",
    label: "Badge Text",
    type: "text",
    group: "Content"
  },
  {
    name: "title",
    label: "Title",
    type: "text",
    group: "Content"
  },
  {
    name: "subtitle",
    label: "Subtitle",
    type: "textarea",
    group: "Content"
  },
  {
    name: "columns",
    label: "Columns",
    type: "select",
    options: [
      { label: "2 Columns", value: "2" },
      { label: "3 Columns", value: "3" },
      { label: "4 Columns", value: "4" },
    ],
    group: "Layout"
  },
  {
    name: "limit",
    label: "Max Items (Dynamic)",
    type: "number",
    min: 1,
    max: 12,
    group: "Data"
  },
  {
    name: "courses",
    label: "Courses (Static)",
    type: "array",
    arrayItemSchema: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Image", type: "image" },
      { name: "price", label: "Price", type: "text" },
      { name: "badge", label: "Badge", type: "text" },
      { name: "duration", label: "Duration", type: "text" },
      { name: "lessons", label: "Lessons", type: "number" },
      { name: "rating", label: "Rating", type: "number", min: 1, max: 5 },
      { name: "students", label: "Students", type: "number" },
    ],
    group: "Data"
  },
  {
    name: "showViewAll",
    label: "Show 'View All' Button",
    type: "boolean",
    group: "Layout"
  },
  {
    name: "backgroundColor",
    label: "Background",
    type: "color",
    group: "Style"
  },
  ...animationSchemaFields,
  ...sizingSchemaFields,
];

export const CourseGridBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { device } = useDevice();
  const [dynamicCourses, setDynamicCourses] = useState<any[]>([]);
  const {
    mode = "static",
    badgeText = "",
    title = "Featured Courses",
    subtitle = "Explore our most popular learning paths.",
    columns = "3",
    limit = 3,
    courses = [
      {
        title: "The Omugwo Masterclass for Moms",
        description: "Complete postnatal guide covering body recovery, mental health, cultural balance, marriage & intimacy, and infant care.",
        image: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800",
        price: "₦49,000",
        badge: "Most Popular",
        duration: "12 Hours",
        lessons: 48,
        rating: 5,
        students: 12000
      },
      {
        title: "Partner Support Training",
        description: "Essential knowledge for fathers and partners to provide meaningful support during the postnatal period.",
        image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800",
        price: "₦29,000",
        duration: "6 Hours",
        lessons: 24,
        rating: 5,
        students: 5400
      },
      {
        title: "Essential Postnatal Care",
        description: "Core fundamentals every parent needs to know for a healthy postpartum journey.",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
        price: "₦39,000",
        duration: "8 Hours",
        lessons: 32,
        rating: 5,
        students: 8200
      }
    ],
    showViewAll = true,
    backgroundColor,
    paddingY = "py-20",
    containerSize = "max-w-7xl",
  } = block.props;

  const animConfig = getAnimationConfig(block.props);

  useEffect(() => {
    if (mode === "dynamic") {
      supabase
        .from("courses")
        .select("*")
        .eq("status", "published")
        .limit(limit)
        .then(({ data }) => {
          if (data) setDynamicCourses(data);
        });
    }
  }, [mode, limit]);

  const displayCourses = mode === "dynamic" ? dynamicCourses : courses;

  const handleChange = (key: string, value: any) => {
    onChange(block.id, { ...block.props, [key]: value });
  };

  const updateCourse = (idx: number, key: string, value: any) => {
    if (mode === "dynamic") return;
    const next = [...courses];
    next[idx] = { ...next[idx], [key]: value };
    handleChange("courses", next);
  };

  const getCourseHref = (course: any, idx: number) => {
    const id = course?.id || course?.course_id || course?.slug || idx;
    return `/courses/${id}`;
  };

  const renderCard = (course: any, idx: number) => (
    <CourseCard
      key={course.id || idx}
      id={course.id || idx}
      title={course.title}
      description={course.description}
      image={course.image_url || course.image}
      price={typeof course.price === 'string' ? parseInt(course.price.replace(/[^\d]/g, '')) : course.price}
      category={course.category}
      rating={course.rating || 4.8}
      students={course.students || 0}
      difficulty_level={course.difficulty_level}
      index={idx}
      isPreview={selected} // Disable enroll button in builder preview
    />
  );

  return (
    <section className={cn(paddingY, "px-6", backgroundColor ? "" : "bg-primary-50/50")} style={{ backgroundColor: backgroundColor || undefined }}>
      <div className={cn("mx-auto", containerSize)}>
        <AnimationWrapper animation={animConfig} className="text-center max-w-3xl mx-auto mb-16">
          {badgeText && (
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-primary-700 text-sm font-bold rounded-full mb-4 shadow-sm">
              {badgeText}
            </span>
          )}
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => handleChange("title", e.currentTarget.textContent || "")}>
            {title}
          </h2>
          <p className="text-xl text-gray-600" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => handleChange("subtitle", e.currentTarget.textContent || "")}>
            {subtitle}
          </p>
        </AnimationWrapper>
        <div className={cn("grid gap-8", getResponsiveGridClasses(Number(columns || 3), device))}>
          {displayCourses.map((course: any, idx: number) => renderCard(course, idx))}
        </div>
        {showViewAll && (
          <div className="mt-16 text-center">
            <a href="/courses" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-900 font-bold rounded-xl hover:border-primary-600 hover:text-primary-600 hover:bg-primary-50 transition-all shadow-sm" onClick={(e) => e.preventDefault()}>
              View All Courses
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

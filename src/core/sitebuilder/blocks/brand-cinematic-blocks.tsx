import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, Star, Clock, BookOpen, Award, Check, ChevronDown, ChevronRight, ArrowRight } from "lucide-react";
import { BlockComponentProps, PropSchema } from "../types";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCartStore } from "../../../stores/cartStore";

// Omugwo Academy Brand Colors (from tailwind.config.js)
const BRAND = {
  primary: "#9333ea", // primary-600
  primaryDark: "#7c3aed", // primary-700
  gold: "#F2CC8F", // african.gold
  navy: "#3D405B", // african.navy
  cream: "#F4F1DE", // african.cream
  terracotta: "#E07A5F", // african.terracotta
  sage: "#81B29A", // african.sage
};

// ============================================
// BRAND CINEMATIC HERO BLOCK
// ============================================
export const brandCinematicHeroBlockSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "badgeText", label: "Badge Text", type: "text", group: "Content" },
  { name: "ctaText", label: "CTA Button Text", type: "text", group: "Content" },
  { name: "price", label: "Price", type: "text", group: "Content" },
  { name: "backgroundImage", label: "Background Image", type: "image", group: "Content" },
  { name: "rating", label: "Rating", type: "text", group: "Stats" },
  { name: "students", label: "Students Count", type: "text", group: "Stats" },
  { name: "duration", label: "Duration", type: "text", group: "Stats" },
  { name: "lessons", label: "Number of Lessons", type: "text", group: "Stats" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const BrandCinematicHeroBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const {
    title = "The Postpartum Masterclass",
    subtitle = "A complete, culturally grounded and medically sound roadmap to help you recover, feel supported, and enjoy motherhood.",
    badgeText = "Masterclass",
    ctaText = "Enroll Now",
    price = "₦49,000",
    backgroundImage = "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=1600",
    rating = "4.9",
    students = "8,432",
    duration = "12 Hours",
    lessons = "48",
  } = block.props;

  const handleChange = (key: string, value: any) => {
    onChange(block.id, { ...block.props, [key]: value });
  };

  const navigate = useNavigate();
  const location = useLocation();
  const { courseId } = useParams<{ courseId?: string }>();
  const addCourse = useCartStore((s) => s.addCourse);

  const searchParams = new URLSearchParams(location.search);
  const builderCourseId = searchParams.get("courseId");
  const actualCourseId = courseId || builderCourseId || block.props?.linkedCourseId || undefined;

  const goToCheckout = () => {
    if (selected) return; // Disable in builder preview
    if (actualCourseId) addCourse(actualCourseId);
    navigate(actualCourseId ? `/checkout/${actualCourseId}` : "/checkout");
  };

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#9333ea]/30 font-sans">
      {/* Cinematic Hero with Omugwo Brand Colors */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#3D405B]/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-[#9333ea]/10 z-10" /> {/* Primary purple tint */}
          <motion.img 
            src={backgroundImage} 
            alt="Background" 
            className="w-full h-full object-cover scale-105"
            style={{ y }}
          />
        </motion.div>

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* Badge with Primary Purple */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-[#9333ea]/20 border border-[#9333ea]/40 text-[#F2CC8F] text-sm font-semibold rounded-full backdrop-blur-sm">
                {badgeText}
              </span>
              <div className="flex items-center gap-1 text-[#F2CC8F]">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-medium">{rating}</span>
              </div>
            </div>

            {/* Title */}
            <h1 
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("title", e.currentTarget.textContent || "")}
            >
              {title}
            </h1>

            {/* Subtitle */}
            <p 
              className="text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("subtitle", e.currentTarget.textContent || "")}
            >
              {subtitle}
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center gap-8 mb-10 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F2CC8F]" />
                {duration}
              </span>
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#F2CC8F]" />
                {lessons} Lessons
              </span>
              <span className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#F2CC8F]" />
                Certificate
              </span>
            </div>

            {/* CTA */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={goToCheckout}
                disabled={selected}
                className={`px-8 py-4 bg-[#9333ea] text-white font-bold rounded-lg hover:bg-[#7c3aed] transition-all shadow-lg shadow-[#9333ea]/30 ${selected ? 'cursor-not-allowed opacity-70' : ''}`}
              >
                {ctaText} — {price}
              </button>
              <button className="w-14 h-14 rounded-full border-2 border-white/30 flex items-center justify-center hover:border-[#9333ea] hover:text-[#F2CC8F] transition-colors">
                <Play className="w-5 h-5 ml-1" />
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-4">{students} students enrolled</p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6 text-[#F2CC8F]" />
        </motion.div>
      </div>
    </div>
  );
};

// ============================================
// BRAND CINEMATIC BODY BLOCK
// ============================================
export const brandCinematicBodyBlockSchema: PropSchema[] = [
  { name: "overviewTitle", label: "Overview Title", type: "text", group: "Content" },
  { name: "description", label: "Description", type: "textarea", group: "Content" },
  { name: "curriculumTitle", label: "Curriculum Title", type: "text", group: "Content" },
  { name: "modules", label: "Modules", type: "array", arrayItemSchema: [
    { name: "id", label: "ID", type: "text" },
    { name: "title", label: "Title", type: "text" },
    { name: "duration", label: "Duration", type: "text" },
    { name: "lessons", label: "Lessons", type: "array", arrayItemSchema: [
      { name: "title", label: "Lesson Title", type: "text" },
      { name: "duration", label: "Duration", type: "text" }
    ]},
  ], group: "Curriculum" },
  { name: "instructorName", label: "Instructor Name", type: "text", group: "Instructor" },
  { name: "instructorRole", label: "Instructor Role", type: "text", group: "Instructor" },
  { name: "instructorAvatar", label: "Instructor Avatar", type: "image", group: "Instructor" },
  { name: "instructorBio", label: "Instructor Bio", type: "textarea", group: "Instructor" },
  { name: "price", label: "Price", type: "text", group: "Pricing" },
  { name: "originalPrice", label: "Original Price", type: "text", group: "Pricing" },
  { name: "highlights", label: "Highlights", type: "array", arrayItemSchema: [
    { name: "text", label: "Highlight", type: "text" }
  ], group: "Pricing" },
  { name: "ctaText", label: "CTA Text", type: "text", group: "Pricing" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const BrandCinematicBodyBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const {
    overviewTitle = "The Definitive Guide to Your Recovery",
    description = "This comprehensive masterclass combines traditional African postpartum wisdom with modern medical expertise.",
    curriculumTitle = "Curriculum",
    modules = [],
    instructorName = "Dr. Megor Ikuenobe",
    instructorRole = "Founder & Lead Instructor",
    instructorAvatar = "https://images.unsplash.com/photo-1559839734-2b6ea4e2a3b6?auto=format&fit=crop&q=80&w=200",
    instructorBio = "Dr. Megor Ikuenobe is a renowned expert in maternal health with over 15 years of experience.",
    price = "₦49,000",
    originalPrice = "₦79,000",
    highlights = [
      { text: "12 Hours on-demand video" },
      { text: "48 Lessons" },
      { text: "Lifetime access" },
      { text: "Certificate of completion" },
    ],
    ctaText = "Enroll Now",
  } = block.props;

  const handleChange = (key: string, value: any) => {
    onChange(block.id, { ...block.props, [key]: value });
  };

  const navigate = useNavigate();
  const location = useLocation();
  const { courseId } = useParams<{ courseId?: string }>();
  const addCourse = useCartStore((s) => s.addCourse);

  const searchParams = new URLSearchParams(location.search);
  const builderCourseId = searchParams.get("courseId");
  const actualCourseId = courseId || builderCourseId || block.props?.linkedCourseId || undefined;

  const goToCheckout = () => {
    if (selected) return;
    if (actualCourseId) addCourse(actualCourseId);
    navigate(actualCourseId ? `/checkout/${actualCourseId}` : "/checkout");
  };

  const [expandedModule, setExpandedModule] = React.useState<string | null>(null);

  return (
    <div className="bg-[#0a0a0a] text-white font-sans">
      {/* Overview Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 
              className="text-3xl md:text-4xl font-bold mb-6 text-[#9333ea]"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("overviewTitle", e.currentTarget.textContent || "")}
            >
              {overviewTitle}
            </h2>
            <p 
              className="text-lg text-gray-300 leading-relaxed"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("description", e.currentTarget.textContent || "")}
            >
              {description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-20 px-6 bg-[#111]">
        <div className="max-w-4xl mx-auto">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-10 text-center"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("curriculumTitle", e.currentTarget.textContent || "")}
          >
            {curriculumTitle}
          </h2>

          <div className="space-y-4">
            {modules.map((module: any, idx: number) => (
              <motion.div
                key={module.id || idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border border-gray-800 rounded-lg overflow-hidden"
              >
                <button
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-900/50 transition-colors"
                  onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
                >
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#9333ea]/20 text-[#F2CC8F] flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </span>
                    <span className="font-medium">{module.title}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>{module.duration}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${expandedModule === module.id ? 'rotate-180' : ''}`} />
                  </div>
                </button>
                
                {expandedModule === module.id && module.lessons && (
                  <div className="px-6 pb-4 space-y-2">
                    {module.lessons.map((lesson: any, lidx: number) => (
                      <div key={lidx} className="flex items-center gap-3 text-sm text-gray-400 py-2">
                        <Play className="w-3 h-3 text-[#F2CC8F]" />
                        {typeof lesson === "string" ? lesson : lesson?.title}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructor & Pricing */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Instructor */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-[#9333ea]">Your Instructor</h3>
            <div className="flex items-start gap-4">
              <img 
                src={instructorAvatar} 
                alt={instructorName}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#9333ea]"
              />
              <div>
                <p className="font-bold">{instructorName}</p>
                <p className="text-sm text-gray-400 mb-2">{instructorRole}</p>
                <p className="text-sm text-gray-300">{instructorBio}</p>
              </div>
            </div>
          </motion.div>

          {/* Pricing Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#9333ea]/30 rounded-2xl p-8"
          >
            <div className="mb-6">
              <span className="text-sm text-[#F2CC8F] font-medium">One-time payment</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-bold">{price}</span>
                {originalPrice && (
                  <span className="text-lg text-gray-500 line-through">{originalPrice}</span>
                )}
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {highlights.map((h: any, idx: number) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-[#9333ea]" />
                  {h.text}
                </li>
              ))}
            </ul>

            <button
              onClick={goToCheckout}
              disabled={selected}
              className={`w-full py-4 bg-[#9333ea] text-white font-bold rounded-lg hover:bg-[#7c3aed] transition-colors ${selected ? 'cursor-not-allowed opacity-70' : ''}`}
            >
              {ctaText}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

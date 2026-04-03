import React from "react";
import { motion } from "framer-motion";
import { Play, Star, Check, ChevronDown, Gem, Award, ArrowRight, Quote } from "lucide-react";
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
  darkText: "#2C2C2C",
};

// ============================================
// BRAND LUXURY HERO BLOCK
// ============================================
export const brandLuxuryHeroBlockSchema: PropSchema[] = [
  { name: "collectionTag", label: "Collection Tag", type: "text", group: "Content" },
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "titleHighlight", label: "Highlight Word", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "heroImage", label: "Hero Image", type: "image", group: "Content" },
  { name: "brandName", label: "Brand Name", type: "text", group: "Header" },
  { name: "buttonText", label: "Button Text", type: "text", group: "Header" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const BrandLuxuryHeroBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const {
    collectionTag = "The Signature Collection",
    title = "The Postpartum Masterclass",
    titleHighlight = "Masterclass",
    subtitle = "Curated expertise for the modern mother. A refined approach to healing and wellness.",
    heroImage = "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=1600",
    brandName = "Omugwo Academy",
    buttonText = "Boutique",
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

  // Render title with highlighted word
  const renderTitle = () => {
    if (!titleHighlight) return title;
    const parts = title.split(new RegExp(`(${titleHighlight})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === titleHighlight.toLowerCase() ? (
        <em key={i} className="font-normal text-[#F2CC8F] not-italic">
          {part}
        </em>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <div className="bg-[#F4F1DE] text-[#2C2C2C] font-serif selection:bg-[#9333ea]/30">

      {/* Refined Navigation */}
      <nav className="relative z-50 px-8 py-6 flex justify-between items-center bg-[#3D405B] text-white">
        <div
          className="tracking-[0.3em] text-sm uppercase"
          contentEditable={selected}
          suppressContentEditableWarning
          onBlur={(e) => handleChange("brandName", e.currentTarget.textContent || "")}
        >
          {brandName}
        </div>
        <button
          className="text-xs uppercase tracking-[0.2em] border border-white/30 px-6 py-2 rounded-sm hover:bg-[#F2CC8F] hover:text-black hover:border-[#F2CC8F] transition-colors"
          onClick={(e) => {
            if (selected) {
              e.preventDefault();
              return;
            }
            goToCheckout();
          }}
        >
          <span
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("buttonText", e.currentTarget.textContent || "")}
          >
            {buttonText}
          </span>
        </button>
      </nav>

      {/* Hero: Luxury Magazine Style */}
      <div className="relative overflow-hidden flex items-center py-24 md:py-32">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Luxury Motherhood"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#3D405B]/30 mix-blend-multiply" />
        </div>

        <div className="relative z-10 w-full px-8 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Collection Tag */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-[#F2CC8F]" />
              <span 
                className="text-xs tracking-[0.3em] uppercase text-[#F2CC8F]"
                contentEditable={selected}
                suppressContentEditableWarning
                onBlur={(e) => handleChange("collectionTag", e.currentTarget.textContent || "")}
              >
                {collectionTag}
              </span>
              <div className="h-px w-12 bg-[#F2CC8F]" />
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4 text-white">
              {renderTitle()}
            </h1>
            </h1>

            {/* Subtitle */}
            <p 
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-sans leading-relaxed"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("subtitle", e.currentTarget.textContent || "")}
            >
              {subtitle}
            </p>

            {/* CTA */}
            <button
              onClick={goToCheckout}
              disabled={selected}
              className={`px-10 py-4 bg-[#9333ea] text-white text-sm uppercase tracking-[0.2em] rounded-sm hover:bg-[#7c3aed] transition-colors ${selected ? 'cursor-not-allowed opacity-70' : ''}`}
            >
              Enroll Now
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// BRAND LUXURY EXPERIENCE BLOCK
// ============================================
export const brandLuxuryExperienceBlockSchema: PropSchema[] = [
  { name: "sectionTitle", label: "Section Title", type: "text", group: "Content" },
  { name: "quote", label: "Quote", type: "textarea", group: "Content" },
  { name: "description", label: "Description", type: "textarea", group: "Content" },
  { name: "instructorName", label: "Instructor Name", type: "text", group: "Instructor" },
  { name: "instructorRole", label: "Instructor Role", type: "text", group: "Instructor" },
  { name: "instructorAvatar", label: "Instructor Avatar", type: "image", group: "Instructor" },
  { name: "image", label: "Side Image", type: "image", group: "Content" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const BrandLuxuryExperienceBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const {
    sectionTitle = "The Experience",
    quote = "A masterclass that elevates the standard of maternal care.",
    description = "This comprehensive masterclass combines traditional African postpartum wisdom with modern medical expertise.",
    instructorName = "Dr. Megor Ikuenobe",
    instructorRole = "Founder & Lead Instructor",
    instructorAvatar = "https://images.unsplash.com/photo-1559839734-2b6ea4e2a3b6?auto=format&fit=crop&q=80&w=200",
    image = "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800",
  } = block.props;

  const handleChange = (key: string, value: any) => {
    onChange(block.id, { ...block.props, [key]: value });
  };

  return (
    <section className="py-24 px-8 md:px-16 bg-[#F4F1DE]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-[#F2CC8F]/40 rounded-sm" />
            <img
              src={image}
              alt="The Experience"
              className="w-full aspect-[4/5] object-cover rounded-sm"
            />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-sm">
              <Quote className="w-8 h-8 text-[#9333ea] mb-2" />
              <p 
                className="text-lg italic text-[#2C2C2C]"
                contentEditable={selected}
                suppressContentEditableWarning
                onBlur={(e) => handleChange("quote", e.currentTarget.textContent || "")}
              >
                "{quote}"
              </p>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <Gem className="w-5 h-5 text-[#9333ea]" />
              <h2 
                className="text-3xl font-light tracking-wide text-[#3D405B]"
                contentEditable={selected}
                suppressContentEditableWarning
                onBlur={(e) => handleChange("sectionTitle", e.currentTarget.textContent || "")}
              >
                {sectionTitle}
              </h2>
            </div>

            <p 
              className="text-lg text-gray-600 font-sans leading-relaxed mb-8"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("description", e.currentTarget.textContent || "")}
            >
              {description}
            </p>

            {/* Instructor */}
            <div className="flex items-center gap-4 pt-8 border-t border-gray-200">
              <img 
                src={instructorAvatar} 
                alt={instructorName}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#9333ea]"
              />
              <div>
                <p className="font-medium">{instructorName}</p>
                <p className="text-sm text-gray-500">{instructorRole}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// BRAND LUXURY CURRICULUM BLOCK
// ============================================
export const brandLuxuryCurriculumBlockSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "modules", label: "Modules", type: "array", arrayItemSchema: [
    { name: "id", label: "ID", type: "text" },
    { name: "title", label: "Title", type: "text" },
    { name: "duration", label: "Duration", type: "text" },
    { name: "lessons", label: "Lessons", type: "array", arrayItemSchema: [
      { name: "text", label: "Lesson", type: "text" }
    ]},
  ], group: "Curriculum" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const BrandLuxuryCurriculumBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const {
    title = "The Curriculum",
    subtitle = "A carefully curated journey through postpartum wellness.",
    modules = [],
  } = block.props;

  const handleChange = (key: string, value: any) => {
    onChange(block.id, { ...block.props, [key]: value });
  };

  const [expandedModule, setExpandedModule] = React.useState<string | null>(null);

  return (
    <section className="py-24 px-8 md:px-16 bg-[#3D405B] text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-light tracking-wide mb-4 text-[#F2CC8F]"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("title", e.currentTarget.textContent || "")}
          >
            {title}
          </h2>
          <p 
            className="text-white/70 font-sans"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("subtitle", e.currentTarget.textContent || "")}
          >
            {subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {modules.map((module: any, idx: number) => (
            <motion.div
              key={module.id || idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="border border-white/10 rounded-sm overflow-hidden"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-white/5 transition-colors"
                onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
              >
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#9333ea] text-white flex items-center justify-center text-sm font-bold">
                    {idx + 1}
                  </span>
                  <span className="font-light tracking-wide">{module.title}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-white/50">
                  <span>{module.duration}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedModule === module.id ? 'rotate-180' : ''}`} />
                </div>
              </button>
              
              {expandedModule === module.id && module.lessons && (
                <div className="px-6 pb-5 pt-2 space-y-2 bg-white/5">
                  {module.lessons.map((lesson: any, lidx: number) => (
                    <div key={lidx} className="flex items-center gap-3 text-sm text-white/70 py-2 font-sans">
                      <Play className="w-3 h-3 text-[#F2CC8F]" />
                      {lesson.text}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// BRAND LUXURY INVESTMENT BLOCK
// ============================================
export const brandLuxuryInvestmentBlockSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "price", label: "Price", type: "text", group: "Pricing" },
  { name: "originalPrice", label: "Original Price", type: "text", group: "Pricing" },
  { name: "highlights", label: "Highlights", type: "array", arrayItemSchema: [
    { name: "text", label: "Highlight", type: "text" }
  ], group: "Pricing" },
  { name: "ctaText", label: "CTA Text", type: "text", group: "Pricing" },
  { name: "guaranteeTitle", label: "Guarantee Title", type: "text", group: "Guarantee" },
  { name: "guaranteeText", label: "Guarantee Text", type: "textarea", group: "Guarantee" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const BrandLuxuryInvestmentBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const {
    title = "The Investment",
    price = "₦49,000",
    originalPrice = "₦79,000",
    highlights = [
      { text: "Lifetime access to all content" },
      { text: "48 premium video lessons" },
      { text: "Downloadable resources" },
      { text: "Certificate of completion" },
      { text: "Private community access" },
    ],
    ctaText = "Begin Your Journey",
    guaranteeTitle = "Our Promise",
    guaranteeText = "If you're not completely satisfied within 30 days, we'll provide a full refund. No questions asked.",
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

  return (
    <section className="py-24 px-8 md:px-16 bg-[#F4F1DE]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-light tracking-wide text-[#3D405B] mb-4"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("title", e.currentTarget.textContent || "")}
          >
            {title}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white border border-[#F2CC8F]/30 rounded-sm p-10 shadow-xl"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            {/* Price */}
            <div>
              <span className="text-sm text-gray-500 uppercase tracking-wider">One-time payment</span>
              <div className="flex items-baseline gap-3 mt-2">
                <span 
                  className="text-4xl font-light text-[#9333ea]"
                  contentEditable={selected}
                  suppressContentEditableWarning
                  onBlur={(e) => handleChange("price", e.currentTarget.textContent || "")}
                >
                  {price}
                </span>
                {originalPrice && (
                  <span className="text-lg text-gray-400 line-through">{originalPrice}</span>
                )}
              </div>
            </div>

            {/* Highlights */}
            <div className="flex-1 md:max-w-md">
              <ul className="space-y-3">
                {highlights.map((h: any, idx: number) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-gray-600 font-sans">
                    <Check className="w-4 h-4 text-[#9333ea]" />
                    {h.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 pt-8 border-t border-gray-100">
            <button
              onClick={goToCheckout}
              disabled={selected}
              className={`w-full py-5 bg-[#9333ea] text-white text-sm uppercase tracking-[0.2em] rounded-sm hover:bg-[#7c3aed] transition-colors ${selected ? 'cursor-not-allowed opacity-70' : ''}`}
            >
              {ctaText}
            </button>
          </div>
        </motion.div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 text-[#9333ea] mb-2">
            <Award className="w-5 h-5" />
            <span className="text-sm uppercase tracking-wider">{guaranteeTitle}</span>
          </div>
          <p className="text-sm text-gray-500 font-sans max-w-md mx-auto">
            {guaranteeText}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

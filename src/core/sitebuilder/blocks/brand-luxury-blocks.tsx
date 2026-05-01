import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
    brandName = "",
    buttonText = "Enroll",
  } = block.props;

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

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
      <nav className={`absolute top-0 w-full z-50 px-8 py-6 flex items-center bg-gradient-to-b from-[#3D405B]/50 to-transparent text-white ${brandName ? 'justify-between' : 'justify-end'}`}>
        {brandName && (
          <div
            className="tracking-[0.3em] text-sm uppercase"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("brandName", (e.currentTarget as any).textContent || "")}
          >
            {brandName}
          </div>
        )}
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
            onBlur={(e) => handleChange("buttonText", (e.currentTarget as any).textContent || "")}
          >
            {buttonText}
          </span>
        </button>
      </nav>

      {/* Hero: Luxury Magazine Style */}
      <div className="relative h-screen overflow-hidden flex items-center">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Luxury Motherhood"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#3D405B]/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F4F1DE]" />
        </motion.div>

        <div className="relative z-10 w-full px-8 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Collection Tag */}
            <h2
              className="text-[#F2CC8F] tracking-[0.4em] text-xs uppercase mb-8 font-sans"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("collectionTag", (e.currentTarget as any).textContent || "")}
            >
              {collectionTag}
            </h2>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4 text-white">
              {renderTitle()}
            </h1>

            {/* Subtitle */}
            <p 
              className="text-white/90 font-sans font-light tracking-wide max-w-xl mx-auto text-lg md:text-xl drop-shadow"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("subtitle", (e.currentTarget as any).textContent || "")}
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
    <section className="bg-[#F4F1DE] text-[#2C2C2C] font-serif">
      <div className="max-w-6xl mx-auto px-8 py-32">
        <div className="text-center mb-24">
          <Gem className="w-8 h-8 mx-auto text-[#F2CC8F] mb-6" />
          <h2
            className="text-3xl font-light uppercase tracking-[0.2em] mb-8"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("sectionTitle", (e.currentTarget as any).textContent || "")}
          >
            {sectionTitle}
          </h2>
          <div className="w-px h-16 bg-[#F2CC8F] mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
            <h3
              className="text-4xl italic font-light leading-tight"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("quote", (e.currentTarget as any).textContent?.replace(/^"|"$/g, "") || "")}
            >
              "{quote}"
            </h3>
            <p
              className="font-sans font-light text-[#555] leading-relaxed text-lg"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("description", (e.currentTarget as any).textContent || "")}
            >
              {description}
            </p>
            <div className="flex items-center gap-6 pt-8 border-t border-gray-200">
              <img src={instructorAvatar} alt="Expert" className="w-16 h-16 rounded-full object-cover grayscale" />
              <div>
                <p
                  className="font-sans font-medium uppercase tracking-widest text-sm"
                  contentEditable={selected}
                  suppressContentEditableWarning
                  onBlur={(e) => handleChange("instructorName", (e.currentTarget as any).textContent || "")}
                >
                  {instructorName}
                </p>
                <p
                  className="font-sans font-light text-xs text-[#888] tracking-wider"
                  contentEditable={selected}
                  suppressContentEditableWarning
                  onBlur={(e) => handleChange("instructorRole", (e.currentTarget as any).textContent || "")}
                >
                  {instructorRole}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative">
            <div className="absolute inset-0 border border-[#F2CC8F] translate-x-4 -translate-y-4" />
            <img src={image} alt="Experience" className="relative z-10 w-full aspect-[3/4] object-cover" />
            <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-24 h-24 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
              <Play className="w-8 h-8 text-[#3D405B] font-light" />
            </button>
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
  { name: "eyebrow", label: "Eyebrow", type: "text", group: "Content" },
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "modules", label: "Modules", type: "array", arrayItemSchema: [
    { name: "id", label: "ID", type: "text" },
    { name: "title", label: "Title", type: "text" },
    { name: "duration", label: "Duration", type: "text" },
    { name: "lessons", label: "Lessons", type: "array", arrayItemSchema: [
      { name: "title", label: "Lesson Title", type: "text" },
      { name: "duration", label: "Duration", type: "text" }
    ]},
  ], group: "Curriculum" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const BrandLuxuryCurriculumBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const {
    eyebrow = "The Curriculum",
    title = "Program Itinerary",
    modules = [],
  } = block.props;

  const handleChange = (key: string, value: any) => {
    onChange(block.id, { ...block.props, [key]: value });
  };

  return (
    <section className="py-24 px-8 md:px-16 bg-[#3D405B] text-white font-serif">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2
            className="text-xs font-sans font-light uppercase tracking-[0.4em] text-[#F2CC8F] mb-4"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("eyebrow", (e.currentTarget as any).textContent || "")}
          >
            {eyebrow}
          </h2>
          <h3
            className="text-4xl italic font-light"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("title", (e.currentTarget as any).textContent || "")}
          >
            {title}
          </h3>
        </div>

        <div className="space-y-16">
          {(modules || []).map((mod: any, i: number) => (
            <div key={mod.id || i} className="relative pl-12 border-l border-white/20 pb-8">
              <div className="absolute left-0 top-0 -translate-x-1/2 w-3 h-3 rounded-full border border-[#F2CC8F] bg-[#3D405B]" />
              <span className="font-sans text-xs tracking-[0.2em] text-[#F2CC8F] block mb-2">PART 0{i + 1}</span>
              <h4
                className="text-3xl font-light mb-6"
                contentEditable={selected}
                suppressContentEditableWarning
                onBlur={(e) => {
                  const next = (modules || []).map((m: any, idx: number) =>
                    idx === i ? { ...m, title: (e.currentTarget as any).textContent || "" } : m
                  );
                  handleChange("modules", next);
                }}
              >
                {String(mod.title).split(": ")[1] || mod.title}
              </h4>
              <ul className="space-y-4">
                {(mod.lessons || []).map((lesson: any, j: number) => (
                  <li
                    key={j}
                    className="flex items-center justify-between font-sans font-light text-sm text-[#CCC] border-b border-white/10 pb-4"
                  >
                    <span
                      contentEditable={selected}
                      suppressContentEditableWarning
                      onBlur={(e) => {
                        const next = (modules || []).map((m: any, idx: number) => {
                          if (idx !== i) return m;
                          const nextLessons = (m.lessons || []).map((l: any, lj: number) => {
                            if (lj !== j) return l;
                            if (typeof l === "string") return { title: (e.currentTarget as any).textContent || "", duration: "" };
                            return { ...l, title: (e.currentTarget as any).textContent || "" };
                          });
                          return { ...m, lessons: nextLessons };
                        });
                        handleChange("modules", next);
                      }}
                    >
                      {typeof lesson === "string" ? lesson : lesson?.title}
                    </span>
                    <span className="italic text-[#888]">Included</span>
                  </li>
                ))}
              </ul>
            </div>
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
  { name: "eyebrow", label: "Eyebrow Label", type: "text", group: "Content" },
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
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
    eyebrow = "Investment",
    title = "Acquire Access",
    subtitle = "Lifetime access to the complete masterclass, curated resources, and priority support.",
    price = "₦49,000",
    originalPrice = "₦79,000",
    ctaText = "Reserve Your Place",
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
    <section className="py-32 px-8 bg-[#F4F1DE] font-serif">
      <div className="max-w-2xl mx-auto text-center">
        <Award className="w-8 h-8 mx-auto text-[#F2CC8F] mb-8" />
        <h2
          className="text-4xl font-light mb-6 text-[#3D405B]"
          contentEditable={selected}
          suppressContentEditableWarning
          onBlur={(e) => handleChange("title", (e.currentTarget as any).textContent || "")}
        >
          {title}
        </h2>
        <p
          className="font-sans font-light text-[#555] mb-12"
          contentEditable={selected}
          suppressContentEditableWarning
          onBlur={(e) => handleChange("subtitle", (e.currentTarget as any).textContent || "")}
        >
          {subtitle}
        </p>

        <div className="border border-[#F2CC8F]/30 p-12 bg-white relative shadow-sm">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4">
            <span
              className="font-sans text-xs tracking-[0.2em] text-[#F2CC8F] uppercase"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("eyebrow", (e.currentTarget as any).textContent || "")}
            >
              {eyebrow}
            </span>
          </div>

          <div className="flex justify-center items-baseline gap-4 mb-8">
            <span className="text-xl text-[#888] line-through font-sans font-light">{originalPrice}</span>
            <span
              className="text-5xl font-light text-[#3D405B]"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("price", (e.currentTarget as any).textContent || "")}
            >
              {price}
            </span>
          </div>

          <button
            onClick={goToCheckout}
            className="w-full bg-[#3D405B] text-white font-sans font-light tracking-[0.2em] uppercase py-5 text-sm hover:bg-black transition-colors"
          >
            {ctaText}
          </button>
        </div>
      </div>
    </section>
  );
};

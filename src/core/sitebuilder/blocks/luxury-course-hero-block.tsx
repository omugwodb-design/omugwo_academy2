import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PlayCircle, Gem } from "lucide-react";
import { BlockComponentProps, PropSchema } from "../types";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCartStore } from "../../../stores/cartStore";

export const luxuryCourseHeroBlockSchema: PropSchema[] = [
  { name: "collectionTag", label: "Collection Tag", type: "text", group: "Content" },
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "titleItalic", label: "Title Italic Part", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "heroImage", label: "Hero Image", type: "image", group: "Content" },
  { name: "brandName", label: "Brand Name", type: "text", group: "Header" },
  { name: "buttonText", label: "Button Text", type: "text", group: "Header" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
  // Style - Colors
  { name: "backgroundColor", label: "Background Color", type: "color", group: "Style" },
  { name: "textColor", label: "Text Color", type: "color", group: "Style" },
  { name: "accentColor", label: "Accent/Gold Color", type: "color", group: "Style" },
  { name: "overlayColor", label: "Overlay Color", type: "color", group: "Style" },
  { name: "overlayOpacity", label: "Overlay Opacity", type: "number", group: "Style", min: 0, max: 100, default: 40 },
];

export const LuxuryCourseHeroBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const {
    collectionTag = "The Signature Collection",
    title = "The Postpartum",
    titleItalic = "Masterclass",
    subtitle = "Curated expertise for the modern mother. A refined approach to healing and wellness.",
    heroImage = "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=1600",
    brandName = "",
    buttonText = "Enroll",
    // Dynamic colors with defaults
    backgroundColor = "#FDFBF7",
    textColor = "#2C2C2C",
    accentColor = "#D4AF37",
    overlayColor = "#2C2C2C",
    overlayOpacity = 40,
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
    if (actualCourseId) addCourse(actualCourseId);
    navigate(actualCourseId ? `/checkout/${actualCourseId}` : "/checkout");
  };

  return (
    <div className="font-serif" style={{ backgroundColor, color: textColor }}>

      {/* Refined Navigation */}
      <nav className={`absolute top-0 w-full z-50 px-8 py-6 flex items-center bg-gradient-to-b from-black/50 to-transparent text-white ${brandName ? 'justify-between' : 'justify-end'}`}>
        {brandName && (
          <div
            className="tracking-[0.3em] text-sm uppercase"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("brandName", (e.currentTarget as HTMLElement).textContent || "")}
          >
            {brandName}
          </div>
        )}
        <button
          className="text-xs uppercase tracking-[0.2em] border border-white/30 px-6 py-2 rounded-sm hover:bg-white hover:text-black transition-colors"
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
            onBlur={(e) => handleChange("buttonText", (e.currentTarget as HTMLElement).textContent || "")}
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
          <div className="absolute inset-0 mix-blend-multiply" style={{ backgroundColor: overlayColor, opacity: overlayOpacity / 100 }} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent" style={{ background: `linear-gradient(to bottom, transparent, transparent, ${backgroundColor})` }} />
        </motion.div>

        <div className="relative z-10 w-full px-8 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h2
              className="tracking-[0.4em] text-xs uppercase mb-8 font-sans"
              style={{ color: accentColor }}
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("collectionTag", (e.currentTarget as HTMLElement).textContent || "")}
            >
              {collectionTag}
            </h2>
            <h1 className="text-5xl md:text-8xl font-light text-white mb-6 tracking-wide drop-shadow-lg">
              <span
                contentEditable={selected}
                suppressContentEditableWarning
                onBlur={(e) => handleChange("title", (e.currentTarget as HTMLElement).textContent || "")}
              >
                {title}
              </span>
              <br />
              <span
                className="italic font-serif"
                contentEditable={selected}
                suppressContentEditableWarning
                onBlur={(e) => handleChange("titleItalic", (e.currentTarget as HTMLElement).textContent || "")}
              >
                {titleItalic}
              </span>
            </h1>
            <p
              className="text-white/90 font-sans font-light tracking-wide max-w-xl mx-auto text-lg md:text-xl drop-shadow"
              contentEditable={selected}
              suppressContentEditableWarning
              onBlur={(e) => handleChange("subtitle", (e.currentTarget as HTMLElement).textContent || "")}
            >
              {subtitle}
            </p>
          </motion.div>
        </div>
      </div>

    </div>
  );
};

import React from "react";
import { ShieldCheck } from "lucide-react";
import { BlockComponentProps, PropSchema } from "../types";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCartStore } from "../../../stores/cartStore";

export const luxuryCourseInvestmentBlockSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "eyebrow", label: "Eyebrow", type: "text", group: "Content" },
  { name: "price", label: "Price", type: "text", group: "Pricing" },
  { name: "originalPrice", label: "Original Price", type: "text", group: "Pricing" },
  { name: "ctaText", label: "CTA Button Text", type: "text", group: "Pricing" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
  // Style - Colors
  { name: "backgroundColor", label: "Background Color", type: "color", group: "Style" },
  { name: "textColor", label: "Text Color", type: "color", group: "Style" },
  { name: "accentColor", label: "Accent/Gold Color", type: "color", group: "Style" },
  { name: "cardBackgroundColor", label: "Card Background", type: "color", group: "Style" },
  { name: "buttonColor", label: "Button Color", type: "color", group: "Style" },
];

export const LuxuryCourseInvestmentBlock: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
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

  const handleChange = (key: string, value: any) => {
    onChange(block.id, { ...block.props, [key]: value });
  };

  const {
    title = "Acquire Access",
    subtitle = "Lifetime access to the complete masterclass, curated resources, and priority support.",
    eyebrow = "Investment",
    price = "₦49,000",
    originalPrice = "₦129,000",
    ctaText = "Reserve Your Place",
    // Dynamic colors
    backgroundColor = "#FDFBF7",
    textColor = "#2C2C2C",
    accentColor = "#D4AF37",
    cardBackgroundColor = "#FFFFFF",
    buttonColor = "#2C2C2C",
  } = block.props || {};

  return (
    <div className="font-serif py-32 px-8 text-center max-w-2xl mx-auto" style={{ backgroundColor, color: textColor }}>
      <ShieldCheck className="w-8 h-8 mx-auto mb-8" style={{ color: accentColor }} />
      <h2
        className="text-4xl font-light mb-6"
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

      <div className="border p-12 relative" style={{ borderColor: `${accentColor}30`, backgroundColor: cardBackgroundColor }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4" style={{ backgroundColor: cardBackgroundColor }}>
          <span
            className="font-sans text-xs tracking-[0.2em] uppercase"
            style={{ color: accentColor }}
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("eyebrow", (e.currentTarget as any).textContent || "")}
          >
            {eyebrow}
          </span>
        </div>

        <div className="flex justify-center items-baseline gap-4 mb-8">
          <span
            className="text-xl text-[#888] line-through font-sans font-light"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("originalPrice", (e.currentTarget as any).textContent || "")}
          >
            {originalPrice}
          </span>
          <span
            className="text-5xl font-light"
            contentEditable={selected}
            suppressContentEditableWarning
            onBlur={(e) => handleChange("price", (e.currentTarget as any).textContent || "")}
          >
            {price}
          </span>
        </div>

        <button
          className="w-full text-white font-sans font-light tracking-[0.2em] uppercase py-5 text-sm hover:opacity-90 transition-colors"
          style={{ backgroundColor: buttonColor }}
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
            onBlur={(e) => handleChange("ctaText", (e.currentTarget as any).textContent || "")}
          >
            {ctaText}
          </span>
        </button>
      </div>
    </div>
  );
};

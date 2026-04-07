import React from "react";
import { BlockComponentProps, PropSchema } from "../types";
import { AnimationWrapper } from "./animation-wrapper";
import { Check, X } from "lucide-react";

export const comparisonBlockSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text" },
  { name: "subtitle", label: "Subtitle", type: "textarea" },
  {
    name: "options", label: "Options", type: "array", arrayItemSchema: [
      { name: "name", label: "Option Name", type: "text" },
      { name: "features", label: "Features", type: "array", arrayItemSchema: [{ name: "text", label: "Item Text", type: "text" }] },
      { name: "isVip", label: "Is Best/Vip", type: "boolean" },
    ]
  },
  { name: "accentColor", label: "Accent Color", type: "color", default: "#7c3aed" },
];

export const ComparisonBlock: React.FC<BlockComponentProps> = ({ block }) => {
  const { title, subtitle, options = [], accentColor = "#7c3aed", animation } = block.props;

  return (
    <AnimationWrapper animation={animation}>
      <div className="py-24 px-6 max-w-7xl mx-auto overflow-x-auto">
        {(title || subtitle) && (
          <div className="text-center mb-16">
            {title && <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-500 max-w-3xl mx-auto">{subtitle}</p>}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {options.map((option: any, index: number) => (
            <div 
              key={index} 
              className={`flex flex-col p-8 rounded-3xl border transition-all duration-300 ${option.isVip ? 'bg-white border-primary shadow-xl ring-2' : 'bg-gray-50 border-gray-100 hover:bg-white hover:shadow-lg'}`}
              style={{ borderColor: option.isVip ? accentColor : undefined }}
            >
              {option.isVip && (
                <div className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full w-fit mb-6" style={{ backgroundColor: accentColor }}>
                  Recommended
                </div>
              )}
              <h3 className="text-2xl font-bold mb-8">{option.name}</h3>
              
              <ul className="space-y-4 flex-grow">
                {option.features.map((feature: any, fIndex: number) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                      {typeof feature === 'string' || !feature.icon || feature.icon === 'check' ? (
                         <Check className="w-5 h-5" style={{ color: accentColor }} />
                      ) : (
                         <X className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <span className="text-gray-600 leading-tight">{typeof feature === 'string' ? feature : feature.text}</span>
                  </li>
                ))}
              </ul>

              {option.ctaText && (
                <button 
                  className={`mt-10 py-4 px-8 rounded-2xl font-bold transition-all ${option.isVip ? 'text-white' : 'border-2 border-gray-200 text-gray-900 group-hover:border-primary'}`}
                  style={{ backgroundColor: option.isVip ? accentColor : undefined, color: option.isVip ? 'white' : undefined }}
                >
                  {option.ctaText}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </AnimationWrapper>
  );
};

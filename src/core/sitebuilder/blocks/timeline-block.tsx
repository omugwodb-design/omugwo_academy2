import React from "react";
import { BlockComponentProps, PropSchema } from "../types";
import { AnimationWrapper } from "./animation-wrapper";
import { CheckCircle2, Circle } from "lucide-react";

export const timelineBlockSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text" },
  { name: "subtitle", label: "Subtitle", type: "textarea" },
  {
    name: "steps", label: "Steps", type: "array", arrayItemSchema: [
      { name: "title", label: "Step Title", type: "text" },
      { name: "description", label: "Step Description", type: "textarea" },
      { name: "date", label: "Date/Label", type: "text" },
    ]
  },
  { name: "accentColor", label: "Accent Color", type: "color", default: "#7c3aed" },
];

export const TimelineBlock: React.FC<BlockComponentProps> = ({ block }) => {
  const { title, subtitle, steps = [], accentColor = "#7c3aed", animation } = block.props;

  return (
    <AnimationWrapper animation={animation}>
      <div className="py-24 px-6 max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className="text-center mb-16">
            {title && <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-600 max-w-3xl mx-auto">{subtitle}</p>}
          </div>
        )}

        <div className="relative">
          {/* Vertical line */}
          <div 
            className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gray-200" 
            style={{ backgroundColor: `${accentColor}20` }}
          />

          <div className="space-y-12">
            {steps.map((step: any, index: number) => (
              <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Dot */}
                <div 
                  className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-white border-4"
                  style={{ borderColor: accentColor }}
                >
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                </div>

                <div className="ml-12 md:ml-0 md:w-1/2 md:px-12">
                  <div className={`p-6 rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    {step.date && <span className="text-sm font-bold uppercase tracking-wider mb-2 block" style={{ color: accentColor }}>{step.date}</span>}
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimationWrapper>
  );
};

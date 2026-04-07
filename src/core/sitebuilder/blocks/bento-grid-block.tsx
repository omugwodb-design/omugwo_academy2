import React from "react";
import { BlockComponentProps, PropSchema } from "../types";
import { AnimationWrapper } from "./animation-wrapper";

export const bentoGridBlockSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text" },
  { name: "subtitle", label: "Subtitle", type: "textarea" },
  {
    name: "items", label: "Grid Items", type: "array", arrayItemSchema: [
      { name: "title", label: "Item Title", type: "text" },
      { name: "description", label: "Item Description", type: "textarea" },
      { name: "image", label: "Item Image", type: "image" },
      { name: "colSpan", label: "Column Span (1 or 2)", type: "number", default: 1 },
      { name: "rowSpan", label: "Row Span (1 or 2)", type: "number", default: 1 },
    ]
  },
  { name: "accentColor", label: "Accent Color", type: "color", default: "#7c3aed" },
];

export const BentoGridBlock: React.FC<BlockComponentProps> = ({ block }) => {
  const { title, subtitle, items = [], accentColor = "#7c3aed", animation } = block.props;

  return (
    <AnimationWrapper animation={animation}>
      <div className="py-24 px-6 max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className="text-center mb-16">
            {title && <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-500 max-w-3xl mx-auto">{subtitle}</p>}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
          {items.map((item: any, index: number) => {
            const colSpan = item.colSpan === 2 ? 'md:col-span-2' : 'md:col-span-1';
            const rowSpan = item.rowSpan === 2 ? 'md:row-span-2' : 'md:row-span-1';
            
            return (
              <div 
                key={index} 
                className={`relative group rounded-3xl overflow-hidden border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${colSpan} ${rowSpan}`}
              >
                {item.image && (
                  <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
                <div className={`absolute inset-0 flex flex-col justify-end p-8 ${item.image ? 'bg-gradient-to-t from-black/80 via-black/40 to-transparent' : 'bg-white'}`}>
                  <h3 className={`text-xl font-bold mb-2 ${item.image ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
                  <p className={`line-clamp-2 ${item.image ? 'text-gray-200' : 'text-gray-500 text-sm'}`}>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AnimationWrapper>
  );
};

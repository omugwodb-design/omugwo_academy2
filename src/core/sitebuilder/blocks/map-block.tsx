import React from "react";
import { BlockComponentProps, PropSchema } from "../types";
import { AnimationWrapper } from "./animation-wrapper";
import { MapPin, Navigation, Map as MapIcon } from "lucide-react";

export const mapBlockSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text" },
  { name: "subtitle", label: "Subtitle", type: "textarea" },
  { name: "address", label: "Address", type: "text" },
  { name: "mapUrl", label: "Map Embed URL (iframe source)", type: "text" },
  { name: "accentColor", label: "Accent Color", type: "color", default: "#7c3aed" },
];

export const MapBlock: React.FC<BlockComponentProps> = ({ block }) => {
  const { title, subtitle, address, mapUrl, accentColor = "#7c3aed", animation } = block.props;

  return (
    <AnimationWrapper animation={animation}>
      <div className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1 space-y-6">
            <div className="p-4 rounded-2xl bg-white w-fit shadow-md mb-8 ring-1 ring-gray-100">
               <MapIcon className="w-8 h-8" style={{ color: accentColor }} />
            </div>
            
            {title && <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-500 max-w-sm mb-8">{subtitle}</p>}
            
            {address && (
              <div className="flex items-start gap-4 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
                <MapPin className="w-6 h-6 mt-1 flex-shrink-0" style={{ color: accentColor }} />
                <div>
                   <h4 className="font-bold text-lg mb-1">Our Location</h4>
                   <p className="text-gray-600 leading-relaxed text-sm">{address}</p>
                   <a href={`https://maps.google.com/?q=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-sm font-bold transition-all hover:gap-3" style={{ color: accentColor }}>
                      Open in Google Maps <Navigation className="w-4 h-4" />
                   </a>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-gray-100 ring-1 ring-gray-200">
            {mapUrl ? (
              <iframe 
               src={mapUrl} 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade" 
              />
            ) : (
                <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                   <div className="text-center p-12">
                      <div className="p-6 bg-white rounded-full w-fit mx-auto shadow-md mb-6 pulse-animation">
                         <MapIcon className="w-12 h-12 text-gray-300" />
                      </div>
                      <p className="text-gray-500 font-medium">Map view available for <span className="font-bold text-gray-900">{address}</span></p>
                   </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </AnimationWrapper>
  );
};

import React from "react";
import { motion } from "framer-motion";
import { BlockComponentProps, PropSchema } from "../types";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCartStore } from "../../../stores/cartStore";
import { ArrowRight, Star, Check, Play, Lock, Shield, Zap, Sparkles, BookOpen, BadgeDollarSign, Heart, Smartphone, MessagesSquare, MousePointer2, History, LayoutGrid, Timer, Quote, FlaskConical, Dna, Plus } from "lucide-react";
import { supabase } from "../../../lib/supabase";

// ============================================
// HELPER FOR DYNAMIC CURRICULUM
// ============================================
const useDynamicModules = (linkedCourseId?: string) => {
  const { courseId: pathCourseId } = useParams<{ courseId?: string }>();
  const location = useLocation();
  const [modules, setModules] = React.useState<any[]>([]);

  const searchParams = new URLSearchParams(location.search);
  const queryCourseId = searchParams.get("courseId");
  const id = pathCourseId || queryCourseId || linkedCourseId;

  React.useEffect(() => {
    const fetchCourse = async () => {
      if (!id) {
        // Fallback dummy data for builder preview
        setModules([
          { title: "Module 1: Introduction", lessons: ["Welcome to the Course", "How to navigate this program", "Setting Your Goals"] },
          { title: "Module 2: Core Concepts", lessons: ["Understanding the Fundamentals", "Advanced Techniques", "Case Studies"] }
        ]);
        return;
      }
      
      try {
        const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
        const { data, error } = await supabase
          .from("courses")
          .select("id, modules(id, title, lessons(id, title, duration_minutes))")
          .eq(isUUID ? "id" : "slug", id)
          .single();
        
        if (error) throw error;
        if (data?.modules) setModules(data.modules);
      } catch (err) {
        console.error("Error fetching curriculum:", err);
        // Fallback for builder
        setModules([
          { title: "Module 1: Core Principles", lessons: ["Getting Started", "The Roadmap", "Resource Overview"] },
          { title: "Module 2: Deep Dive", lessons: ["Primary Strategies", "Implementation", "Next Steps"] }
        ]);
      }
    };
    fetchCourse();
  }, [id]);

  return modules;
};

// ============================================
// 1. NEO-BRUTALIST STYLE
// ============================================
export const neoBrutalistHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "ctaText", label: "CTA Text", type: "text", group: "Content" },
  { name: "price", label: "Price", type: "text", group: "Content" },
  { name: "primaryColor", label: "Primary Color", type: "color", group: "Style" },
  { name: "image", label: "Hero Image", type: "image", group: "Content" },
];

export const NeoBrutalistHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Master Your Postpartum Recovery", subtitle = "Bold, direct, and effective guidance for modern mothers.", ctaText = "ENROLL NOW", price = "₦49,000", primaryColor = "#FACC15", image = "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800" } = block.props;
  return (
    <div className="py-24 px-8 border-b-8 border-black font-black" style={{ backgroundColor: primaryColor }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="bg-white border-4 border-black p-4 inline-block shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <span className="uppercase tracking-tighter text-sm">Course Enrollment Live</span>
          </div>
          <h1 className="text-6xl md:text-8xl uppercase leading-none tracking-tighter" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
          <p className="text-2xl font-bold border-l-8 border-black pl-6" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
          <div className="flex flex-wrap gap-6 items-center">
            <button className="px-10 py-6 bg-black text-white text-2xl hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,1)] transition-all shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, ctaText: e.currentTarget.textContent })}>
              {ctaText}
            </button>
            <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-4xl" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, price: e.currentTarget.textContent })}>
              {price}
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-black translate-x-4 translate-y-4" />
          <img src={image} className="relative z-10 w-full aspect-square object-cover border-4 border-black grayscale hover:grayscale-0 transition-all duration-500" />
        </div>
      </div>
    </div>
  );
};

export const neoBrutalistFeaturesSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "items", label: "Feature Items", type: "array", group: "Content" },
];

export const NeoBrutalistFeatures: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "CORE MODULES", items = ["CLINICAL EXPERTISE", "CULTURAL WISDOM", "24/7 SUPPORT"] } = block.props;
  return (
    <div className="py-24 px-8 border-b-8 border-black bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black uppercase mb-16 underline decoration-8" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item: string, i: number) => (
            <div key={i} className="border-8 border-black p-8 font-black text-3xl uppercase hover:-translate-x-2 hover:-translate-y-2 transition-all shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] bg-white">
              <span contentEditable={selected} onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = e.currentTarget.textContent || "";
                onChange(block.id, { ...block.props, items: newItems });
              }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export const neoBrutalistCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "accentColor", label: "Accent Color", type: "color", group: "Style" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const NeoBrutalistCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "COURSE SYLLABUS", accentColor = "#FACC15" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-24 px-8 border-b-8 border-black bg-white font-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl uppercase mb-16 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] inline-block p-4 border-4 border-black" style={{ backgroundColor: accentColor }} contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <div className="space-y-12">
          {modules.map((mod: any, i: number) => {
            const colors = ["#FACC15", "#3B82F6", "#EF4444", "#10B981"];
            const modColor = colors[i % colors.length];
            return (
              <div key={i} className="border-8 border-black p-10 shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all bg-white relative">
                <div className="absolute -top-6 -left-6 border-4 border-black px-4 py-2 font-black text-2xl rotate-[-5deg] z-20" style={{ backgroundColor: modColor }}>MODULE 0{i+1}</div>
                <div className="flex justify-between items-center mb-8 pt-4">
                  <h3 className="text-4xl uppercase underline decoration-8">{mod.title}</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6 text-xl">
                  {(mod.lessons || []).map((l: any, j: number) => (
                    <div key={j} className="flex items-center gap-4 border-4 border-black p-5 bg-gray-50 hover:bg-black hover:text-white transition-colors group">
                      <div className="w-10 h-10 border-4 border-black bg-white text-black group-hover:bg-white group-hover:text-black flex items-center justify-center font-black">{j+1}</div>
                      <span className="uppercase tracking-tighter">{typeof l === 'string' ? l : l.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export const NeoBrutalistCTA: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "READY TO TRANSFORM?", btnText = "GRAB YOUR SEAT", accentColor = "#FACC15" } = block.props;
  return (
    <div className="py-32 px-8 bg-black text-white text-center">
      <div className="max-w-4xl mx-auto space-y-12">
        <h2 className="text-7xl font-black uppercase tracking-tighter" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <button className="px-16 py-8 font-black text-3xl uppercase transition-all hover:scale-105 active:scale-95" style={{ backgroundColor: accentColor, color: 'black', boxShadow: '8px 8px 0px 0px white' }}>
          {btnText}
        </button>
      </div>
    </div>
  );
};

// ============================================
// 2. GLASSMORPHIC STYLE
// ============================================
export const glassmorphicHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "gradientFrom", label: "Gradient From", type: "color", group: "Style" },
  { name: "gradientTo", label: "Gradient To", type: "color", group: "Style" },
  { name: "heroImage", label: "Hero Image", type: "image", group: "Content" },
];

export const GlassmorphicHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Elevate Your Healing Journey", subtitle = "Modern science meets ethereal design in the ultimate postpartum masterclass.", gradientFrom = "#6366f1", gradientTo = "#d946ef", heroImage = "https://images.unsplash.com/photo-1549419163-94f796a56ec7?auto=format&fit=crop&q=80&w=800", ctaText = "Start The Masterclass", price = "FREE" } = block.props;
  return (
    <div className="relative min-h-[90vh] flex items-center overflow-hidden py-24" style={{ background: `linear-gradient(135deg, ${gradientFrom}22, ${gradientTo}22)` }}>
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-30 animate-pulse" style={{ background: gradientFrom }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-30 animate-pulse" style={{ background: gradientTo }} />
      <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3 space-y-8">
            <div className="backdrop-blur-xl bg-white/40 border border-white/50 p-12 rounded-[40px] shadow-2xl relative overflow-hidden group">
              <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-900 mb-6" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
              <p className="text-xl text-slate-700 leading-relaxed font-medium mb-10" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
              <div className="flex items-center gap-8">
                <button className="px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:shadow-xl transition-all" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, ctaText: e.currentTarget.textContent })}>{ctaText}</button>
                <span className="text-2xl font-black text-slate-900" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, price: e.currentTarget.textContent })}>{price}</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 relative">
            <div className="relative z-10 aspect-[4/5] rounded-[40px] overflow-hidden border-8 border-white/30 shadow-2xl backdrop-blur-md">
              <img src={heroImage} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const glassmorphicStatsSchema: PropSchema[] = [
  { name: "stats", label: "Stats", type: "array", group: "Content" },
];

export const GlassmorphicStats: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { stats = [{ l: "Students", v: "2k+" }, { l: "Rating", v: "4.9" }, { l: "Modules", v: "12" }] } = block.props;
  return (
    <div className="py-24 px-8 bg-slate-950">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {stats.map((s: any, i: number) => (
          <div key={i} className="p-8 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 text-center">
            <div className="text-4xl font-black text-white mb-2" contentEditable={selected} onBlur={(e) => {
              const n = [...stats]; n[i] = { ...n[i], v: e.currentTarget.textContent };
               onChange(block.id, { ...block.props, stats: n });
            }}>{s.v}</div>
            <div className="text-blue-400 font-bold uppercase tracking-widest text-xs" contentEditable={selected} onBlur={(e) => {
              const n = [...stats]; n[i] = { ...n[i], l: e.currentTarget.textContent };
               onChange(block.id, { ...block.props, stats: n });
            }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
export const GlassmorphicCTA: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Join the Future of Healing", btnText = "Secure My Spot" } = block.props;
  return (
    <div className="py-32 px-8 bg-slate-900 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/20 rounded-full blur-[160px]" />
      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
        <h2 className="text-6xl font-black text-white" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <button className="px-12 py-5 bg-white text-slate-900 rounded-2xl font-bold text-xl hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] transition-all" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, btnText: e.currentTarget.textContent })}>{btnText}</button>
      </div>
    </div>
  );
};

export const glassmorphicCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const GlassmorphicCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Program Architecture" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-32 px-8 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/20 blur-[120px] rounded-full" />
      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="text-5xl font-black text-white text-center mb-24 tracking-tight" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <div className="grid gap-12">
          {modules.map((mod: any, i: number) => (
            <div key={i} className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-[32px] p-12 hover:bg-white/[0.05] transition-all">
              <div className="flex items-start gap-8 mb-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-purple-500/20">
                  {i+1}
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">{mod.title}</h3>
                  <p className="text-slate-400 text-sm uppercase tracking-widest font-semibold">{mod.lessons?.length || 0} Strategic Assets</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                {(mod.lessons || []).map((l: any, j: number) => (
                  <div key={j} className="group flex items-center gap-4 text-slate-300 hover:text-white transition-colors cursor-default">
                    <div className="w-2 h-2 rounded-full bg-purple-500 group-hover:scale-150 transition-transform" />
                    <span className="text-lg font-medium">{typeof l === 'string' ? l : l.title}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================
// 3. CYBERPUNK STYLE
// ============================================
export const cyberpunkHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "accentColor", label: "Accent Color", type: "color", group: "Style" },
  { name: "image", label: "Hero Image", type: "image", group: "Content" },
];

export const CyberpunkHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "POSTPARTUM_PROTOCOL.SYS", accentColor = "#00f3ff", image = "https://images.unsplash.com/photo-1550751827-4b0d2c4d8e2d?auto=format&fit=crop&q=80&w=800", ctaText = "Initialize Enrollment", price = "49K_NGN" } = block.props;
  return (
    <div className="min-h-screen bg-black text-white relative flex items-center p-8 overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `linear-gradient(${accentColor}44 1px, transparent 1px), linear-gradient(90deg, ${accentColor}44 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-3 py-1 border border-cyan-500 font-mono text-[10px]" style={{ color: accentColor }}>[ ACCESS_GRANTED ]</div>
            <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic skew-x-[-10deg]" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
            <div className="flex gap-4 items-center">
              <button className="px-8 py-4 border-2 font-black uppercase tracking-widest" style={{ borderColor: accentColor, color: accentColor }} contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, ctaText: e.currentTarget.textContent })}>{ctaText}</button>
              <div className="font-mono text-xl" style={{ color: accentColor }} contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, price: e.currentTarget.textContent })}>{price}</div>
            </div>
          </div>
          <div className="relative border-4 border-white p-4">
            <img src={image} className="w-full grayscale hover:grayscale-0 transition-all duration-700" />
            <div className="absolute bottom-6 right-6 px-4 py-2 bg-white text-black font-black uppercase tracking-widest">v2.0.4</div>
          </div>
        </div>
      </div>
    </div>
  );
};
export const cyberpunkStatsSchema: PropSchema[] = [
  { name: "stats", label: "Stats", type: "array", group: "Content" },
];

export const CyberpunkStats: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { stats = [{ l: "NODES_SYNCED", v: "2,048" }, { l: "UPTIME", v: "99.9%" }, { l: "SECURITY", v: "EAL7+" }] } = block.props;
  return (
    <div className="py-20 bg-black border-y-4 border-white/10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 px-8">
        {stats.map((s: any, i: number) => (
          <div key={i} className="relative group">
            <div className="absolute inset-0 bg-cyan-500/5 blur-xl group-hover:bg-cyan-500/10 transition-all" />
            <div className="relative p-8 border border-white/10 bg-black/40 skew-x-[-10deg] group-hover:border-cyan-500/50 transition-all">
              <div className="text-4xl font-black text-white mb-2 font-mono" contentEditable={selected} onBlur={(e) => {
                const n = [...stats]; n[i] = { ...n[i], v: e.currentTarget.textContent };
                onChange(block.id, { ...block.props, stats: n });
              }}>{s.v}</div>
              <div className="text-cyan-400 font-mono text-[10px] tracking-[0.3em]" contentEditable={selected} onBlur={(e) => {
                const n = [...stats]; n[i] = { ...n[i], l: e.currentTarget.textContent };
                onChange(block.id, { ...block.props, stats: n });
              }}>{s.l}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const cyberpunkCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "accent", label: "Accent Color", type: "color", group: "Style" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const CyberpunkCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "DATA_STRUCTURE", accent = "#00f3ff" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-24 px-8 bg-black font-mono relative overflow-hidden">
      {/* Background scanline effect */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%' }} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 flex justify-between items-end border-b border-white/20 pb-8">
          <h2 className="text-5xl font-black text-white italic flex items-center gap-6" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>
             <div className="w-4 h-12 skew-x-[-20deg]" style={{ backgroundColor: accent }} />
             {title}
          </h2>
          <div className="text-[10px] text-white/40 tracking-[0.6em] hidden md:block">STATUS: ENCRYPTED_LINK_ESTABLISHED</div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {modules.map((mod: any, i: number) => (
            <div key={i} className="bg-black/40 backdrop-blur-sm p-12 border border-white/5 hover:border-cyan-500/50 group transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent pointer-events-none" />
              <div className="flex justify-between items-start mb-10">
                 <div>
                    <span style={{ color: accent }} className="text-xs mb-3 block tracking-[0.4em] font-bold">NODE_0{i+1}</span>
                    <h3 className="text-3xl font-black text-white uppercase group-hover:text-cyan-400 transition-colors tracking-tighter">{mod.title}</h3>
                 </div>
                 <div className="font-mono text-[8px] text-white/20 border border-white/10 px-2 py-1">BLOCK_ID: {mod.id?.slice(0,8)}</div>
              </div>
              <ul className="space-y-4 border-l border-white/10 pl-8">
                {(mod.lessons || []).map((l: any, j: number) => (
                  <li key={j} className="text-sm text-white/50 flex justify-between group/li hover:text-white transition-colors cursor-crosshair">
                    <span className="flex items-center gap-3">
                      <span className="text-[10px] opacity-20">[{j+1}]</span>
                      {typeof l === 'string' ? l : l.title}
                    </span>
                    <span className="opacity-0 group-hover/li:opacity-100 text-[10px] font-bold animate-pulse" style={{ color: accent }}>{'//'} RUNNING</span>
                  </li>
                ))}
              </ul>
              {/* Decorative corner brackets */}
              <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: accent }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CyberpunkCTA: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "ESTABLISH_CONNECTION", accent = "#00f3ff" } = block.props;
  return (
    <div className="py-32 bg-black border-t-2" style={{ borderColor: accent }}>
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <h2 className="text-5xl font-mono font-black italic skew-x-[-10deg]" style={{ color: accent }} contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <button className="px-20 py-8 bg-transparent border-2 text-white font-mono font-black animate-pulse" style={{ borderColor: accent, boxShadow: `0 0 20px ${accent}` }}>RUN_INSTALLER.EXE</button>
      </div>
    </div>
  );
};

// ============================================
// 4. ZEN STYLE
// ============================================
export const zenHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "ctaText", label: "CTA Text", type: "text", group: "Content" },
  { name: "image", label: "Hero Image", type: "image", group: "Content" },
];

export const ZenHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Breathe. Heal. Grow.", subtitle = "A gentle, centered approach to your postpartum recovery journey.", ctaText = "Begin Your Journey", image = "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800" } = block.props;
  return (
    <div className="bg-[#FAF9F6] py-32 px-8 font-serif text-[#2C2C2C] overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
          <h1 className="text-7xl md:text-8xl font-light italic leading-tight" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
          <p className="text-xl text-slate-500 font-light leading-relaxed max-w-lg" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
          <div className="pt-6">
            <button className="text-sm uppercase tracking-[0.4em] font-bold border-b-2 border-slate-900 pb-4 hover:px-12 transition-all" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, ctaText: e.currentTarget.textContent })}>{ctaText}</button>
          </div>
        </motion.div>
        <div className="relative">
          <div className="absolute -inset-10 bg-slate-100 rounded-full blur-[80px] -z-10" />
          <img src={image} className="w-full aspect-[4/5] object-cover rounded-[100px] shadow-sm grayscale-[0.3] hover:grayscale-0 transition-all duration-1000" />
        </div>
      </div>
    </div>
  );
};

export const zenCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const ZenCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "The Path to Recovery" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-32 px-8 bg-[#FDFCF9] font-serif text-[#2C2C2C]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-xs tracking-[0.4em] uppercase text-slate-400">Curriculum</h2>
          <h3 className="text-5xl font-light italic" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h3>
        </div>
        <div className="space-y-16">
          {modules.map((mod: any, i: number) => (
            <div key={i} className="group">
              <div className="flex flex-col md:flex-row gap-8">
                <span className="text-4xl font-light text-slate-200">0{i+1}</span>
                <div className="flex-1 space-y-4">
                  <h4 className="text-2xl font-light" contentEditable={selected} onBlur={(e) => {
                    const newModules = [...modules];
                    newModules[i] = { ...newModules[i], title: e.currentTarget.textContent };
                    // No direct module mutation allowed here, usually fetched from DB
                  }}>{mod.title}</h4>
                  <ul className="space-y-2">
                    {(mod.lessons || []).map((lesson: any, j: number) => (
                      <li key={j} className="flex items-center text-sm text-slate-500 font-sans tracking-wide">
                        <Lock className="w-3 h-3 mr-4 opacity-30" />
                        {typeof lesson === 'string' ? lesson : lesson.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export const ZenCTA: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Embrace the Stillness", btnText = "Begin Journey" } = block.props;
  return (
    <div className="py-32 px-8 bg-[#FDFCF9] text-center border-t border-slate-100">
      <div className="max-w-2xl mx-auto space-y-12">
        <h2 className="text-4xl font-serif italic font-light" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <button className="border-b-2 border-slate-900 pb-4 text-sm uppercase tracking-[0.3em] font-bold hover:px-8 transition-all" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, btnText: e.currentTarget.textContent })}>{btnText}</button>
      </div>
    </div>
  );
};

// ============================================
// 5. EDITORIAL STYLE
// ============================================
export const editorialHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "accent", label: "Accent Text", type: "text", group: "Content" },
  { name: "image", label: "Main Image", type: "image", group: "Content" },
];

export const EditorialHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "THE MODERN APPROACH", accent = "Postpartum", image = "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800" } = block.props;
  return (
    <div className="bg-[#FAF9F6] py-24 px-8 pt-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end border-b border-black pb-8 mb-16">
          <span className="font-serif italic text-3xl">Volume IV</span>
          <span className="text-[10px] font-black uppercase tracking-[0.5em]">Academy Edition 2026</span>
        </div>
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            <h1 className="text-[12vw] font-serif leading-[0.8] tracking-tighter uppercase mb-20" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
            <div className="max-w-lg space-y-12">
               <p className="text-xl font-light leading-relaxed text-slate-600" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, body: e.currentTarget.textContent })}>A curated collection of wisdom, clinical expertise, and cultural healing practices for the new mother.</p>
               <button className="px-12 py-5 bg-black text-white font-black uppercase tracking-widest hover:translate-x-4 transition-transform" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, ctaText: e.currentTarget.textContent })}>Enroll Now</button>
            </div>
          </div>
          <div className="lg:col-span-4 relative pt-12">
            <div className="absolute top-0 right-0 text-[10vw] font-serif italic text-black/10 select-none">{accent}</div>
            <img src={image} className="w-full aspect-[3/4] object-cover relative z-10 shadow-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
};
export const editorialCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const EditorialCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "THE TABLE OF CONTENTS" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-40 px-8 bg-white font-serif">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[6vw] font-light leading-none mb-32 border-b border-black pb-12" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <div className="grid gap-24">
          {modules.map((mod: any, i: number) => (
            <div key={i} className="grid lg:grid-cols-12 gap-12 group">
              <div className="lg:col-span-1 text-xs font-black uppercase tracking-[0.5em] pt-4">Chapter 0{i+1}</div>
              <div className="lg:col-span-11">
                <h3 className="text-4xl font-light italic mb-10 group-hover:translate-x-8 transition-transform duration-700">{mod.title}</h3>
                <div className="columns-1 md:columns-2 gap-20 space-y-6 pt-8 border-t border-slate-100">
                  {(mod.lessons || []).map((l: any, j: number) => (
                    <div key={j} className="flex justify-between items-baseline gap-4 text-slate-500 font-sans group/line">
                      <span className="text-xs uppercase tracking-widest font-bold text-black border-b-2 border-transparent group-hover/line:border-black transition-all pb-1">{typeof l === 'string' ? l : l.title}</span>
                      <div className="flex-1 border-b border-dotted border-slate-300" />
                      <span className="text-[10px] font-black opacity-30">P.{j+1}2</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const EditorialCTA: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "THE FINAL WORD", btnText = "Limited Enrollment" } = block.props;
  return (
    <div className="py-32 px-8 bg-white border-t-8 border-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <h2 className="text-7xl font-serif font-black flex-1" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <button className="px-16 py-8 bg-black text-white font-bold uppercase tracking-widest text-xl hover:scale-105 transition-transform" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, btnText: e.currentTarget.textContent })}>{btnText}</button>
      </div>
    </div>
  );
};

// ============================================
// 6. GAMIFIED STYLE
// ============================================
export const gamifiedHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "accentColor", label: "Accent Color", type: "color", group: "Style" },
];

export const GamifiedHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "LEVEL UP YOUR PARENTING", subtitle = "Unlock the ultimate postpartum protocols. Master your recovery, unlock rewards.", accentColor = "#bef264" } = block.props;
  return (
    <div className="bg-slate-950 py-32 px-8 font-mono text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <div className="max-w-7xl mx-auto relative z-10 text-center space-y-12">
        <div className="inline-block px-4 py-1 border-2 border-dashed rounded-full text-xs uppercase tracking-widest animate-pulse" style={{ borderColor: accentColor, color: accentColor }}>[ Quest Available ]</div>
        <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter uppercase leading-none" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
        <p className="text-xl md:text-2xl opacity-60 max-w-2xl mx-auto" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
        <div className="flex justify-center gap-8 pt-8">
          <button className="px-12 py-6 bg-white text-black font-black uppercase text-xl hover:scale-110 active:scale-95 transition-all" style={{ boxShadow: `0 0 30px ${accentColor}` }}>Start Game</button>
          <div className="hidden md:flex flex-col items-start justify-center text-left">
            <span className="text-[10px] opacity-40 uppercase">Instructor Power</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" style={{ color: accentColor }} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const gamifiedCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "accent", label: "Accent Color", type: "color", group: "Style" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const GamifiedCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "QUEST PROGRESSION", accent = "#bef264" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-24 px-8 bg-slate-950 font-mono text-white">
      <div className="max-w-4xl mx-auto">
        <div className="mb-20 border-l-4 p-8" style={{ borderColor: accent, backgroundColor: `${accent}11` }}>
           <h2 className="text-xs mb-2 opacity-50 tracking-[0.3em] uppercase">Current Level: Rookie Mother</h2>
           <h3 className="text-4xl font-black uppercase tracking-tighter" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h3>
        </div>
        <div className="space-y-12">
          {modules.map((mod: any, i: number) => (
            <div key={i} className="group relative bg-slate-900/50 p-10 border border-white/5 rounded-3xl hover:border-lime-400/50 transition-all">
              <div className="flex items-center gap-8 mb-8">
                <div className="w-16 h-16 rounded-full border-4 border-slate-800 flex items-center justify-center font-black text-2xl group-hover:border-lime-400 transition-colors">{i+1}</div>
                <div>
                  <h4 className="text-2xl font-bold uppercase tracking-tight">{mod.title}</h4>
                  <span className="text-[10px] opacity-40">ITEM_DROP: 100XP + BADGE_FRAGMENT</span>
                </div>
              </div>
              <ul className="space-y-3 pl-24">
                {(mod.lessons || []).map((l: any, j: number) => (
                  <li key={j} className="flex items-center gap-4 text-xs uppercase tracking-widest opacity-60">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-lime-400" />
                    {typeof l === 'string' ? l : l.title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export const GamifiedCTA: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "BOSS BATTLE READY?" } = block.props;
  return (
    <div className="py-32 bg-slate-950 font-mono text-center">
      <div className="max-w-2xl mx-auto space-y-8 p-12 border-4 border-dashed border-white/20">
        <h2 className="text-5xl font-black text-white" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <button className="w-full py-6 bg-lime-400 text-black font-black text-2xl animate-bounce" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, btnText: e.currentTarget.textContent })}>START QUEST</button>
      </div>
    </div>
  );
};

// ============================================
// 7. SCRAPBOOK STYLE
// ============================================
export const scrapbookHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "note", label: "Handwritten Note", type: "text", group: "Content" },
  { name: "image", label: "Main Image", type: "image", group: "Content" },
  { name: "bgColor", label: "Bg Color", type: "color", group: "Style" },
];

export const ScrapbookHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Mom's Journey", note = "Always remember to take it one day at a time. ❤️", image = "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800", bgColor = "#eeede9" } = block.props;
  return (
    <div className="py-24 px-8 relative" style={{ backgroundColor: bgColor }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
           <div className="relative inline-block rotate-[-2deg]">
             <div className="absolute inset-x-0 bottom-[-10%] h-8 bg-yellow-200/50 -z-10 blur-sm" />
             <h1 className="text-7xl font-serif text-slate-800" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
           </div>
           <div className="bg-white p-12 shadow-xl border rotate-[1deg] relative max-w-md">
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-40 h-8 bg-blue-200/40 -rotate-2" />
             <div className="flex flex-col gap-6 items-center">
               <h2 className="text-2xl font-serif italic text-slate-600 leading-relaxed" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, note: e.currentTarget.textContent })}>{note}</h2>
               <button className="px-12 py-5 bg-orange-600 text-white rounded-full font-bold shadow-xl hover:rotate-2 transition-transform" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, ctaText: e.currentTarget.textContent })}>Start Saving Memories</button>
             </div>
           </div>
        </div>
        <div className="relative group">
          <motion.div whileHover={{ rotate: 0 }} initial={{ rotate: 5 }} className="bg-white p-4 shadow-2xl relative z-10 transition-transform">
             <img src={image} className="w-full aspect-[4/5] object-cover" />
          </motion.div>
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-teal-400/10 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </div>
  );
};

export const scrapbookCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const ScrapbookCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "What We'll Learn Together" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-24 px-8 bg-[#f5f4ef] font-serif relative overflow-hidden">
      {/* Decorative scrap elements */}
      <div className="absolute top-10 left-1/4 w-32 h-32 bg-yellow-100/40 rounded-full blur-3xl -rotate-12" />
      <div className="absolute bottom-10 right-1/4 w-40 h-40 bg-pink-100/30 rounded-full blur-3xl rotate-12" />
      
      <div className="max-w-5xl mx-auto space-y-24 relative">
        <div className="text-center">
          <h2 className="text-6xl text-slate-800 inline-block relative rotate-[-1deg]" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>
            {title}
            <div className="absolute -bottom-4 left-0 w-full h-2 bg-teal-400/20 -z-10" />
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-16">
          {modules.map((mod: any, i: number) => (
            <div key={i} className={`bg-white p-12 shadow-xl border-8 border-white relative transition-transform hover:scale-[1.02] ${i % 2 === 0 ? 'rotate-[1deg]' : 'rotate-[-1.5deg]'}`}>
              {/* Tape accents on corners */}
              <div className="absolute -top-4 -left-4 w-16 h-8 bg-blue-200/40 -rotate-45 z-20" />
              <div className="absolute -bottom-4 -right-4 w-16 h-8 bg-pink-200/40 -rotate-45 z-20" />
              
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">{i+1}</span>
                <h3 className="text-3xl text-slate-700 italic">{mod.title}</h3>
              </div>
              <ul className="space-y-5">
                {(mod.lessons || []).map((l: any, iInner: number) => (
                  <li key={iInner} className="flex items-start gap-4 text-slate-500 group">
                    <Heart className="w-4 h-4 text-pink-400 fill-pink-400 mt-1 flex-shrink-0 group-hover:scale-125 transition-transform" />
                    <span className="text-lg font-medium border-b border-dashed border-slate-200 group-hover:border-slate-400 transition-colors w-full pb-1">{typeof l === 'string' ? l : l.title}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 pt-6 border-t border-slate-100 flex justify-between items-center italic text-slate-400 text-sm">
                 <span>Chapter {i+1}</span>
                 <Check className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================
// 8. COSMIC STYLE
// ============================================
export const cosmicHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "glowColor", label: "Glow Color", type: "color", group: "Style" },
];

export const CosmicHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "EXPAND YOUR WORLD", subtitle = "A cosmic approach to early motherhood and self-discovery.", glowColor = "#a855f7" } = block.props;
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden p-8">
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-purple-800/10 to-transparent blur-[120px]" style={{ color: glowColor }} />
      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-12">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
           <h1 className="text-7xl md:text-[10vw] font-black text-white leading-none tracking-tighter uppercase" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
           <p className="text-xl md:text-2xl text-purple-200/60 font-light" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
        </motion.div>
        <div className="flex gap-6 justify-center pt-8">
           <button className="px-12 py-5 bg-white text-black rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform" style={{ boxShadow: `0 0 40px ${glowColor}55` }} contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, ctaText: e.currentTarget.textContent })}>Enter The Orbit</button>
        </div>
      </div>
      <div className="absolute top-[20%] left-[10%] w-[1px] h-32 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
      <div className="absolute bottom-[20%] right-[10%] w-[1px] h-32 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
    </div>
  );
};

export const cosmicCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "accent", label: "Accent Color", type: "color", group: "Style" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const CosmicCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "THE EXPANSION PATH", accent = "#a855f7" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-32 px-8 bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.1),transparent_70%)]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-center text-[10vw] font-black uppercase tracking-tighter mb-40 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <div className="relative space-y-40">
          {/* Vertical orbit line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-purple-500/50 to-transparent hidden lg:block" />
          
          {modules.map((mod: any, i: number) => (
            <div key={i} className="flex flex-col lg:flex-row gap-16 items-center group">
              <motion.div initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} className="flex-1 space-y-6 lg:text-right order-2 lg:order-1">
                 <div className="space-y-2">
                    <span className="text-xs tracking-[0.4em] uppercase text-purple-400">Sphere 0{i+1}</span>
                    <h3 className="text-5xl font-black">{mod.title}</h3>
                 </div>
                 <div className="grid gap-6">
                   {(mod.lessons || []).map((l: any, j: number) => (
                     <div key={j} className="text-purple-200/50 text-xl uppercase tracking-widest font-light hover:text-white transition-all cursor-default flex items-center lg:justify-end gap-4 group/item">
                       <span className="group-hover/item:translate-x-[-10px] transition-transform">{typeof l === 'string' ? l : l.title}</span>
                       <div className="w-2 h-2 rounded-full border border-purple-500 group-hover/item:bg-purple-500" />
                     </div>
                   ))}
                 </div>
              </motion.div>
              
              <div className="relative order-1 lg:order-2">
                 <div className="w-40 h-40 rounded-full border-2 flex items-center justify-center text-5xl font-black relative z-10 bg-slate-950 transition-all group-hover:scale-110 group-hover:shadow-[0_0_60px_rgba(168,85,247,0.3)] shadow-[0_0_30px_rgba(168,85,247,0.1)]" style={{ borderColor: accent, color: accent }}>{i+1}</div>
                 <div className="absolute inset-0 rounded-full blur-[40px] opacity-20 group-hover:opacity-60 transition-opacity animate-pulse" style={{ backgroundColor: accent }} />
              </div>
              
              <div className="flex-1 order-3 hidden lg:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================
// 9. BAUHAUS STYLE
// ============================================
export const bauhausHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "accentColor", label: "Accent Color", type: "color", group: "Style" },
];

export const BauhausHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "THE ACADEMY SYSTEM", accentColor = "#dc2626" } = block.props;
  return (
    <div className="bg-[#f2f2f2] min-h-screen py-24 px-8 relative flex items-center">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-900 border-l-[12px] border-black" />
      <div className="max-w-7xl mx-auto relative z-10 w-full grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-9 space-y-12">
           <h1 className="text-8xl md:text-[15vw] font-black leading-[0.85] tracking-tighter text-black uppercase" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
           <div className="w-64 h-8" style={{ backgroundColor: accentColor }} />
        </div>
         <div className="lg:col-span-3 self-end pb-24">
            <div className="space-y-4">
               <p className="text-3xl font-black text-white italic" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>04 Modules</p>
               <button className="w-full py-5 bg-red-600 text-white font-black uppercase tracking-widest shadow-xl" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, btnText: e.currentTarget.textContent })}>Join Now</button>
            </div>
         </div>
      </div>
    </div>
  );
};

export const bauhausCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const BauhausCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "THE MODULE GRID" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-24 px-8 bg-[#f2f2f2] font-black border-y-[12px] border-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[12vw] leading-[0.8] mb-32 tracking-tighter uppercase" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-4 border-black">
          {modules.map((mod: any, i: number) => {
            const colors = ["#dc2626", "#2563eb", "#facc15", "#000000"];
            const textColors = ["text-white", "text-white", "text-black", "text-white"];
            const color = colors[i % colors.length];
            const textColor = textColors[i % colors.length];
            return (
              <div key={i} className={`p-10 flex flex-col justify-between min-h-[500px] border-black border-r-4 last:border-r-0 border-b-4 md:border-b-0 hover:scale-[1.02] hover:z-10 transition-transform ${textColor}`} style={{ backgroundColor: color }}>
                <div>
                   <div className="text-6xl mb-12 opacity-30">0{i+1}</div>
                   <h3 className="text-4xl leading-none uppercase mb-8">{mod.title}</h3>
                </div>
                <div className="space-y-6 pt-12 border-t-[6px] border-current">
                  {(mod.lessons || []).map((l: any, j: number) => (
                    <div key={j} className="text-sm uppercase tracking-tighter flex gap-4 items-start">
                      <div className="w-3 h-3 bg-current mt-1 flex-shrink-0" />
                      <span>{typeof l === 'string' ? l : l.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const retrospectiveCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const RetrospectiveCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Primary Curriculum" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-32 px-8 bg-[#E9E4D9] font-serif border-y-2 border-slate-300">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-[5vw] italic font-light text-center mb-32 text-slate-800" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <div className="space-y-24">
          {modules.map((mod: any, i: number) => (
            <div key={i} className="relative p-12 border border-slate-300 shadow-sm transition-all group hover:shadow-xl bg-white/50">
               <div className="absolute -top-4 left-10 px-4 bg-[#E9E4D9] text-xs uppercase tracking-[0.4em] text-slate-400">Class {i+1}</div>
               <h3 className="text-3xl text-slate-800 font-light italic mb-10 pb-4 border-b border-slate-200">{mod.title}</h3>
               <div className="grid md:grid-cols-2 gap-8">
                 {(mod.lessons || []).map((l: any, j: number) => (
                   <div key={j} className="flex gap-4 items-baseline text-slate-600 group/item hover:text-slate-900 transition-colors">
                      <span className="text-[10px] font-sans font-black opacity-30 italic">{j+1}</span>
                      <span className="text-lg leading-snug">{typeof l === 'string' ? l : l.title}</span>
                   </div>
                 ))}
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
// ============================================
// 10. RETROSPECTIVE STYLE
// ============================================
export const retrospectiveHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "image", label: "Hero Image", type: "image", group: "Content" },
  { name: "bgColor", label: "Bg Color", type: "color", group: "Style" },
];

export const RetrospectiveHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "Classic Care", image = "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800", bgColor = "#E9E4D9" } = block.props;
  return (
    <div className="py-32 px-8 overflow-hidden font-serif" style={{ backgroundColor: bgColor }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
           <div className="inline-block px-4 py-1 border border-slate-400 text-xs tracking-widest uppercase text-slate-500 mb-4">Edition IV // 2026</div>
           <h1 className="text-8xl font-light italic text-slate-800 leading-none" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
            <p className="text-2xl text-slate-600 leading-relaxed font-light italic" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>Rediscover tradition through a modern lens.</p>
            <button className="px-16 py-6 bg-slate-800 text-[#E9E4D9] rounded-[40px] text-lg font-light tracking-[0.2em] uppercase hover:bg-black transition-colors" contentEditable={selected} suppressContentEditableWarning onBlur={(e) => onChange(block.id, { ...block.props, btnText: e.currentTarget.textContent })}>Apply Today</button>
         </div>
        <div className="relative flex justify-end">
           <div className="absolute inset-0 bg-slate-200/50 rounded-full blur-[100px] -z-10" />
           <div className="w-[85%] aspect-[3/4] border-[20px] border-white shadow-2xl overflow-hidden relative rotate-[2deg]">
              <img src={image} className="w-full h-full object-cover sepia-[0.3]" />
           </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// 11. SCIENTIFIC STYLE (5 VARIANTS)
// ============================================

export const scientificHeroSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "subtitle", label: "Subtitle", type: "textarea", group: "Content" },
  { name: "variant", label: "Design Variant", type: "select", group: "Style", options: [
    { label: "V1: Clinical/Medical", value: "clinical" },
    { label: "V2: Research/Lab", value: "research" },
    { label: "V3: Botanical/Nature", value: "botanical" },
    { label: "V4: Modern Biotech", value: "biotech" },
    { label: "V5: Academic/Traditional", value: "academic" }
  ]},
  { name: "accentColor", label: "Accent Color", type: "color", group: "Style" },
];

export const ScientificHero: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "POSTPARTUM PHYSIOLOGY", subtitle = "An evidence-based exploration of maternal recovery and clinical best practices.", variant = "clinical", accentColor = "#0ea5e9" } = block.props;

  const renderVariant = () => {
    switch (variant) {
      case "research":
        return (
          <div className="bg-slate-950 text-white py-32 px-8 font-mono border-b border-white/10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
              <div className="flex-1 space-y-10">
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/20 text-[10px] tracking-widest text-emerald-400">STATUS: PEER_REVIEWED_CONFIRMED</div>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
                <p className="text-xl md:text-2xl text-white/40 leading-relaxed max-w-xl" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
                <div className="pt-10 border-t border-white/5 flex gap-12">
                   <div>
                     <span className="text-[10px] text-white/20 block mb-2 uppercase">Core Accuracy</span>
                     <span className="text-3xl font-black text-emerald-400">99.8%</span>
                   </div>
                   <div>
                     <span className="text-[10px] text-white/20 block mb-2 uppercase">Data Sample</span>
                     <span className="text-3xl font-black text-emerald-400">12k+</span>
                   </div>
                </div>
              </div>
              <div className="flex-1 relative aspect-square bg-white/5 border border-white/10 p-20 rounded-full flex items-center justify-center">
                  <FlaskConical className="w-full h-full text-emerald-400 opacity-20" />
                  <div className="absolute inset-0 border-4 border-dashed border-emerald-400/20 rounded-full animate-spin-slow" />
              </div>
            </div>
          </div>
        );
      case "botanical":
        return (
          <div className="bg-[#FAF9F6] py-32 px-8 font-serif text-emerald-950">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
               <div className="flex-1 space-y-8">
                 <h1 className="text-7xl md:text-8xl font-light italic leading-tight" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
                 <p className="text-2xl text-emerald-800 font-light leading-relaxed max-w-lg italic border-l-4 border-emerald-200 pl-8" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
                 <button className="px-12 py-5 bg-emerald-950 text-white font-bold rounded-full hover:bg-emerald-800 transition-colors">Download Syllabus</button>
               </div>
               <div className="flex-1 grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed" className="w-full h-full object-cover rounded-[100px] grayscale hover:grayscale-0 transition-all duration-700" />
                  <div className="bg-emerald-50 rounded-full flex items-center justify-center p-12 text-center italic text-emerald-800/50">
                    "Healing through the wisdom of nature."
                  </div>
               </div>
            </div>
          </div>
        );
      case "biotech":
        return (
          <div className="bg-white py-32 px-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -z-10 skew-x-[-15deg] translate-x-1/2" />
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
              <div className="flex-1 space-y-12">
                <div className="w-12 h-1 bg-blue-600" />
                <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9]" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
                <p className="text-xl text-slate-500 font-medium tracking-tight" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
                <div className="flex flex-wrap gap-4">
                  {["GENOMIC DATA", "CELLULAR RECOVERY", "BIOMETRIC MONITORING"].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-slate-100 text-[10px] font-black uppercase tracking-widest">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex-1 relative aspect-[16/10] bg-blue-600 rounded-[40px] shadow-2xl p-12 overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.2),transparent)]" />
                 <Dna className="w-48 h-48 text-white opacity-20 animate-pulse" />
                 <div className="absolute bottom-10 left-10 text-white/40 font-mono text-xs">MODEL_ID: BIOS_09.4X</div>
              </div>
            </div>
          </div>
        );
      case "academic":
        return (
          <div className="bg-[#F2F2F2] py-40 px-8 font-serif border-y-[1px] border-slate-300">
             <div className="max-w-4xl mx-auto text-center space-y-12">
               <div className="flex justify-center gap-4 mb-4">
                  <div className="w-[1px] h-12 bg-slate-300" />
                  <span className="text-xs uppercase tracking-[0.5em] text-slate-400 rotate-180 [writing-mode:vertical-lr]">OMUGWO ACADEMY</span>
               </div>
               <h1 className="text-7xl md:text-8xl font-black text-slate-900 leading-none uppercase tracking-tighter" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
               <p className="text-2xl text-slate-600 font-light leading-relaxed max-w-2xl mx-auto italic" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
               <div className="flex justify-center gap-10 pt-16">
                  <div className="bg-white p-8 border border-slate-200 shadow-sm rotate-[-2deg] transition-transform hover:rotate-0">
                    <span className="text-xs font-black block mb-2 uppercase text-slate-400">CREDITS</span>
                    <span className="text-3xl font-black text-slate-800">4.0 GPA</span>
                  </div>
                  <div className="bg-white p-8 border border-slate-200 shadow-sm rotate-[3deg] transition-transform hover:rotate-0">
                    <span className="text-xs font-black block mb-2 uppercase text-slate-400">DURATION</span>
                    <span className="text-3xl font-black text-slate-800">12 WEEKS</span>
                  </div>
               </div>
             </div>
          </div>
        );
      default: // clinical
        return (
          <div className="bg-white py-32 px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-10">
                <div className="flex items-center gap-4 text-blue-600 font-bold text-sm">
                   <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center"><FlaskConical className="w-4 h-4" /></div>
                   EXPLORE SCIENTIFIC MODULES
                </div>
                <h1 className="text-7xl md:text-[90px] font-black leading-[0.95] tracking-tighter text-slate-900 uppercase" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h1>
                <p className="text-xl text-slate-500 leading-relaxed font-medium" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, subtitle: e.currentTarget.textContent })}>{subtitle}</p>
                <div className="flex gap-8">
                  <button className="px-10 py-5 bg-blue-600 text-white font-black rounded-2xl shadow-[0_20px_40px_rgba(37,99,235,0.2)] hover:-translate-y-1 transition-all">Start Reading Insights</button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-blue-50 rounded-full blur-[120px] -z-10" />
                <div className="grid grid-cols-2 gap-6 relative z-10">
                   {[1, 2, 3, 4].map(i => (
                     <div key={i} className="aspect-square bg-white border border-slate-100 p-8 rounded-[32px] shadow-sm hover:shadow-xl hover:scale-105 transition-all text-center space-y-4">
                        <div className="w-12 h-12 bg-slate-50 rounded-2xl mx-auto flex items-center justify-center text-blue-600 font-bold">0{i}</div>
                        <h4 className="font-black text-slate-800 text-xs uppercase tracking-widest">Phase 0{i} Data</h4>
                     </div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return renderVariant();
};

export const scientificCurriculumSchema: PropSchema[] = [
  { name: "title", label: "Title", type: "text", group: "Content" },
  { name: "linkedCourseId", label: "Linked Course ID", type: "text", group: "Settings" },
];

export const ScientificCurriculum: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "CLINICAL SYLLABUS" } = block.props;
  const modules = useDynamicModules(block.props?.linkedCourseId);

  return (
    <div className="py-32 px-8 bg-white font-sans">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-20">
         <div className="lg:col-span-4 space-y-8">
            <div className="h-[2px] w-12 bg-blue-600" />
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
            <p className="text-slate-400 text-lg">Detailed breakdown of clinical and restorative phases.</p>
         </div>
         <div className="lg:col-span-8 space-y-16">
            {modules.map((mod: any, i: number) => (
              <div key={i} className="group border-b border-slate-100 pb-16 last:border-0">
                 <div className="flex justify-between items-start mb-8">
                    <h3 className="text-3xl font-black text-slate-800 uppercase tracking-tight">{mod.title}</h3>
                    <span className="px-3 py-1 bg-slate-50 text-[10px] text-slate-400 font-bold uppercase tracking-widest">Module IV.{i+1}</span>
                 </div>
                 <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                   {(mod.lessons || []).map((l: any, j: number) => (
                     <div key={j} className="flex items-center gap-4 text-slate-500 font-medium hover:text-blue-600 transition-colors">
                       <Plus className="w-3 h-3 text-blue-600" />
                       {typeof l === 'string' ? l : l.title}
                     </div>
                   ))}
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export const ScientificCTA: React.FC<BlockComponentProps> = ({ block, onChange, selected }) => {
  const { title = "JOIN THE CLINICAL RECOVERY PROGRAM", btnText = "Enroll via Portal" } = block.props;
  return (
    <div className="py-40 bg-slate-900 text-white text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 40px)', backgroundSize: '40px 40px' }} />
      <div className="max-w-4xl mx-auto relative z-10 space-y-12">
        <h2 className="text-6xl font-black tracking-tighter uppercase leading-[0.9]" contentEditable={selected} onBlur={(e) => onChange(block.id, { ...block.props, title: e.currentTarget.textContent })}>{title}</h2>
        <div className="flex justify-center flex-col md:flex-row gap-6">
          <button className="px-16 py-8 bg-blue-600 text-white font-black uppercase text-xl rounded-2xl hover:bg-blue-500 transition-all">{btnText}</button>
          <button className="px-16 py-8 border-2 border-white/20 text-white font-black uppercase text-xl rounded-2xl hover:bg-white hover:text-slate-900 transition-all">Download Info</button>
        </div>
      </div>
    </div>
  );
};

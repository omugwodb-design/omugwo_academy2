import { Template } from "./types";

const id = () => Math.random().toString(36).substr(2, 9);

// Shared course data for all templates
const COURSE_DATA = {
  title: "The Postpartum Masterclass",
  subtitle: "A complete, culturally grounded and medically sound roadmap to help you recover, feel supported, and enjoy motherhood.",
  description: "Complete guide for new mothers covering recovery, nutrition, and baby care basics. This comprehensive program is designed to bridge the gap between traditional wisdom and modern medical science.",
  instructor: {
    name: "Dr. Megor Ikuenobe",
    role: "Founder & Maternal Health Expert",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    bio: "Dr. Megor is a distinguished medical professional and early childhood development specialist."
  },
  stats: {
    students: "8,432",
    rating: 4.9,
    duration: "12 Hours",
    lessons: 48
  },
  modules: [
    { id: "m1", title: "Module 1: Body Recovery", duration: "2h 15m", lessons: ["Introduction to Postpartum Recovery", "Understanding Your Body's Changes", "Safe Exercise Guidelines", "Nutrition for Recovery"] },
    { id: "m2", title: "Module 2: Mental Health", duration: "1h 45m", lessons: ["Recognizing Baby Blues vs PPD", "Building Your Support System", "Self-Care Strategies"] },
    { id: "m3", title: "Module 3: Cultural Balance", duration: "1h 30m", lessons: ["Understanding Expectations", "Setting Healthy Boundaries"] },
    { id: "m4", title: "Module 4: Infant Care", duration: "2h 00m", lessons: ["Feeding Basics", "Understanding Baby Sleep", "Newborn Care Essentials"] }
  ],
  price: "₦49,000",
  originalPrice: "₦129,000",
  heroImage: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=1600",
};

export const DIVERSE_COURSE_TEMPLATES: Template[] = [
  // 1: NEO-BRUTALIST
  {
    id: "course-neo-brutalist",
    name: "Neo-Brutalist Course",
    description: "Bold, high-contrast design with heavy borders and vibrant colors",
    thumbnail: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["neo-brutalist", "bold", "modern", "high-contrast"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "light", brandName: "OMUGWO" } },
      { id: id(), type: "neo_brutalist_hero", label: "Hero", props: { title: "THE POSTPARTUM MASTERCLASS", subtitle: "BOLD GUIDANCE FOR MODERN MOTHERS. NO FLUFF. JUST RESULTS.", primaryColor: "#FACC15" } },
      { id: id(), type: "neo_brutalist_features", label: "Features", props: { title: "WHAT YOU GET", items: ["CLINICAL EXPERTISE", "CULTURAL WISDOM", "LIFETIME ACCESS", "COMMUNITY SUPPORT"] } },
      { id: id(), type: "neo_brutalist_curriculum", label: "Curriculum", props: { title: "THE SYLLABUS", accentColor: "#FACC15" } },
      { id: id(), type: "neo_brutalist_cta", label: "CTA", props: { title: "READY TO TRANSFORM?", btnText: "GRAB YOUR SEAT", accentColor: "#FACC15" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "dark", brandName: "OMUGWO ACADEMY" } }
    ]
  },
  // 2: GLASSMORPHIC
  {
    id: "course-glassmorphic",
    name: "Glassmorphic Course",
    description: "Elegant translucent layers with vibrant background gradients",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["glassmorphism", "modern", "elegant", "gradients"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "transparent", brandName: "Omugwo" } },
      { id: id(), type: "glassmorphic_hero", label: "Hero", props: { title: "Crystal Clear Postpartum Care", subtitle: "A premium learning experience designed for the modern mother." } },
      { id: id(), type: "glassmorphic_stats", label: "Stats", props: { stats: [
        { label: "Students", value: "8K+" },
        { label: "Rating", value: "4.9" },
        { label: "Lessons", value: "48" }
      ] } },
      { id: id(), type: "glassmorphic_curriculum", label: "Curriculum", props: { title: "Course Roadmap" } },
      { id: id(), type: "glassmorphic_cta", label: "CTA", props: { title: "Step Into Clarity" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "light" } }
    ]
  },
  // 3: CYBERPUNK
  {
    id: "course-cyberpunk",
    name: "Cyberpunk Course",
    description: "Neon-drenched high-tech aesthetic for a futuristic vibe",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["cyberpunk", "neon", "dark", "futuristic"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "dark", brandName: "OMUGWO.SYS" } },
      { id: id(), type: "cyberpunk_hero", label: "Hero", props: { title: "UPGRADE YOUR MOTHERHOOD", subtitle: "ACCESS THE ULTIMATE POSTPARTUM PROTOCOL. SYSTEM ONLINE." } },
      { id: id(), type: "cyberpunk_stats", label: "Stats", props: { title: "SYSTEM STATS" } },
      { id: id(), type: "cyberpunk_curriculum", label: "Curriculum", props: { title: "THE PROTOCOL" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "dark" } }
    ]
  },
  // 4: EDITORIAL
  {
    id: "course-editorial",
    name: "Editorial Course",
    description: "Sophisticated magazine-style layout with elegant typography",
    thumbnail: "https://images.unsplash.com/photo-1544716124-73951c84919d?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["editorial", "magazine", "serif", "sophisticated"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "light", brandName: "The Academy" } },
      { id: id(), type: "editorial_hero", label: "Hero", props: { title: "The Art of Postpartum", subtitle: "An exploration of healing, tradition, and modern medicine." } },
      { id: id(), type: "editorial_curriculum", label: "Curriculum", props: { title: "The Anthology" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "light" } }
    ]
  },
  // 5: ZEN
  {
    id: "course-zen",
    name: "Zen Course",
    description: "Calm, minimalist design focused on tranquility and focus",
    thumbnail: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["zen", "minimalist", "calm", "soft"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "light", brandName: "ZenOmugwo" } },
      { id: id(), type: "zen_hero", label: "Hero", props: { title: "Breathe. Heal. Grow.", subtitle: "A gentle path through your postpartum journey." } },
      { id: id(), type: "zen_curriculum", label: "Curriculum", props: { title: "The Journey Within" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "light" } }
    ]
  },
  // 6: GAMIFIED
  {
    id: "course-gamified",
    name: "Gamified Course",
    description: "Arcade-inspired design with levels, badges, and fun UI",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["gamified", "arcade", "fun", "retro"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "dark", brandName: "LEVEL UP" } },
      { id: id(), type: "gamified_hero", label: "Hero", props: { title: "LEVEL UP YOUR PARENTING", subtitle: "READY TO UNLOCK THE ULTIMATE MOM BADGE?" } },
      { id: id(), type: "gamified_curriculum", label: "Curriculum", props: { title: "STAGES & QUESTS" } },
      { id: id(), type: "gamified_cta", label: "CTA", props: { title: "READY FOR THE BOSS BATTLE?" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "dark" } }
    ]
  },
  // 7: SCRAPBOOK
  {
    id: "course-scrapbook",
    name: "Scrapbook Course",
    description: "Handmade, organic feel with paper textures and tape accents",
    thumbnail: "https://images.unsplash.com/photo-1586075010623-26c50d39a730?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["scrapbook", "organic", "textured", "personal"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "light", brandName: "Diary" } },
      { id: id(), type: "scrapbook_hero", label: "Hero", props: { title: "My Omugwo Diary", note: "Memories, healing, and growth." } },
      { id: id(), type: "scrapbook_curriculum", label: "Curriculum", props: { title: "Chapters of Recovery" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "light" } }
    ]
  },
  // 8: COSMIC
  {
    id: "course-cosmic",
    name: "Cosmic Course",
    description: "Deep space aesthetic with stars, nebulas, and grand scale",
    thumbnail: "https://images.unsplash.com/photo-1464802686167-b939a67a0621?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["cosmic", "space", "dark", "grand"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "dark", brandName: "Cosmos" } },
      { id: id(), type: "cosmic_hero", label: "Hero", props: { title: "The Universal Mother", subtitle: "Exploring the vast journey of creation and recovery." } },
      { id: id(), type: "cosmic_curriculum", label: "Curriculum", props: { title: "The Constellation" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "dark" } }
    ]
  },
  // 9: BAUHAUS
  {
    id: "course-bauhaus",
    name: "Bauhaus Course",
    description: "Geometric abstraction with primary colors and structural logic",
    thumbnail: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["bauhaus", "geometric", "abstract", "modernist"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "light", brandName: "BAUHAUS" } },
      { id: id(), type: "bauhaus_hero", label: "Hero", props: { title: "FORM FOLLOWS FUNCTION", subtitle: "A structured system for your postpartum wellbeing." } },
      { id: id(), type: "bauhaus_curriculum", label: "Curriculum", props: { title: "THE MODULE GRID" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "light" } }
    ]
  },
  // 10: RETROSPECTIVE
  {
    id: "course-retrospective",
    name: "Retrospective Course",
    description: "Vintage-inspired design with warm tones and classic vibes",
    thumbnail: "https://images.unsplash.com/photo-1520038410233-7141ec7ae74d?auto=format&fit=crop&q=80&w=400",
    category: "course_sales",
    pageType: "course_sales",
    tags: ["retrospective", "vintage", "retro", "warm"],
    blocks: [
      { id: id(), type: "navigation", label: "Navigation", props: { variant: "light", brandName: "Heritage" } },
      { id: id(), type: "retrospective_hero", label: "Hero", props: { title: "Classic Postpartum Care", subtitle: "Timeless wisdom for the modern age." } },
      { id: id(), type: "retrospective_curriculum", label: "Curriculum", props: { title: "Tradition & Learning" } },
      { id: id(), type: "footer", label: "Footer", props: { variant: "light" } }
    ]
  }
];

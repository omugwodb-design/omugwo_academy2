import { Template } from "./types";

const id = () => Math.random().toString(36).substr(2, 9);

const NAV = { brandName: "Omugwo Academy", ctaText: "Start Learning", ctaLink: "/courses", variant: "light", paddingY: "py-4", containerSize: "max-w-7xl", menuItems: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Courses", href: "/courses" }, { label: "Community", href: "/community" }, { label: "Webinars", href: "/webinars" }, { label: "Contact", href: "/contact" }] };
const FTR = { brandName: "Omugwo Academy", variant: "dark", paddingY: "py-16", containerSize: "max-w-7xl", menuItems: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Courses", href: "/courses" }, { label: "Community", href: "/community" }, { label: "Webinars", href: "/webinars" }, { label: "Contact", href: "/contact" }] };

export const BLOG_TEMPLATES_EXTENDED: Template[] = [
    {
        id: "blog-editorial-v1",
        name: "Standard Editorial",
        description: "A clean, reading-focused layout for editorial articles and long-form content.",
        thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=400",
        category: "editorial",
        pageType: "blog",
        tags: ["clean", "minimal", "editorial"],
        difficulty: "beginner",
        use_case: "standard-article",
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Article Hero", props: { variant: "minimal", title: "The Hidden Wisdom of Omugwo: Why the First 40 Days Matter Most", backgroundImage: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1920", paddingY: "py-32", badgeText: "TRADITION & SCIENCE" } },
            { id: id(), type: "content", label: "Intro Section", props: { title: "Introduction", body: "The Omugwo tradition is more than just a custom; it's a profound system of support that has nurtured African families for generations. In this article, we explore the deep psychological and physical benefits of this sacred time.\n\nStudies show that social support during the postpartum period significantly reduces the risk of postpartum depression. The Omugwo framework provides this support naturally, creating a village of care around the new mother.", backgroundColor: "#ffffff" } },
            { id: id(), type: "quote", label: "Key Insight", props: { text: "The most powerful tool a new mother has is the support of a knowledgeable, caring community.", author: "Dr. Megor Ikuenobe" } },
            { id: id(), type: "content", label: "Detailed Reading", props: { body: "From the meticulous preparation of nutritious meals like pepper soup and yam to the gentle guidance of an experienced mother or mother-in-law, every element of the Omugwo journey is designed to foster recovery and connection.\n\nAs urbanization continues to pull families away from their roots, we must build digital infrastructure that replicates the safety net of the traditional village. Technology is not the enemy of tradition; it is the bridge that allows tradition to survive in a modern world." } },
            { id: id(), type: "newsletter", label: "Newsletter", props: { title: "Join Our Weekly Wisdom", subtitle: "Get the latest on postnatal care and cultural traditions." } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-immersive-story-v1",
        name: "Immersive Narrative",
        description: "Emotional, narrative-driven layout with large visuals and pacing elements.",
        thumbnail: "https://images.unsplash.com/photo-1544717297-fa154da09fcf?auto=format&fit=crop&q=80&w=400",
        category: "storytelling",
        pageType: "blog",
        tags: ["narrative", "story", "immersive"],
        difficulty: "intermediate",
        use_case: "journey-log",
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Immersive Hero", props: { variant: "centered", title: "Baby's First Flight: A Lagos to London Story", backgroundImage: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=1920", badgeText: "REAL STORIES", paddingY: "py-48" } },
            { id: id(), type: "content", label: "Opening Narrative", props: { title: "A Life in Motion", body: "Being a military wife means your support system is often transient. Here is how I managed three postpartum recoveries while stationed in three different states.\n\nNavigating MMIA with a 3-month old is a feat of endurance, but the true journey begins at 30,000 feet." } },
            { id: id(), type: "timeline", label: "Journey Milestones", props: { title: "The Highs and Lows", steps: [{ title: "Departure", description: "Lagos heat, tight security, and a diaper change mid-queue." }, { title: "In-Flight", description: "Breastfeeding while turbulent—the ultimate balancing act." }, { title: "Arrival", description: "Managing jet lag while building a new village in a new city." }] } },
            { id: id(), type: "image", label: "Emotional Anchor", props: { url: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=1200", caption: "The moment we finally landed and felt the cold London air." } },
            { id: id(), type: "content", label: "Closing Reflection", props: { body: "Every labor is unique. Don't compare your journey to anyone else's. Focus on your body's signals, trust your instincts, and don't hesitate to reach out for support. This is your moment, mama." } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-comprehensive-guide-v1",
        name: "Ultimate Guide Template",
        description: "Structured knowledge delivery with sequential steps, callouts, and summaries.",
        thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400",
        category: "educational",
        pageType: "blog",
        tags: ["guide", "tutorial", "educational"],
        difficulty: "beginner",
        use_case: "how-to-guide",
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Guide Hero", props: { variant: "minimal", title: "How to Prepare the Perfect Omugwo Pepper Soup", subtitle: "A step-by-step guide to the most vital postpartum meal in West Africa.", backgroundImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1920", badgeText: "SACRED NUTRITION" } },
            { id: id(), type: "features", label: "Quick Specs", props: { title: "Preparation Stats", columns: "4", features: [{ title: "Prep Time", description: "20 mins", icon: "clock" }, { title: "Cook Time", description: "45 mins", icon: "flame" }, { title: "Healing factor", description: "High", icon: "heart" }, { title: "Yield", description: "4-6 bowls", icon: "users" }] } },
            { id: id(), type: "timeline", label: "Steps", props: { title: "The Sequential Process", steps: [{ title: "Source Fresh Ingredients", description: "Choose fresh catfish, authentic Uda and Uziza seeds." }, { title: "Spice Blend Mastery", description: "Grind your spices to release healing properties." }, { title: "Slow Simmering", description: "Let flavors meld over low heat for maximum potency." }] } },
            { id: id(), type: "pro_tip", label: "The Secret Ingredient", props: { title: "Pro Tip", content: "Each spice in Omugwo pepper soup has a specific purpose. Uda helps in uterine contraction, while Uziza aids digestion." } },
            { id: id(), type: "content", label: "Deep Dive", props: { title: "The Science of Healing", body: "Traditional baths and nutrition work together. While the soup heals from inside, the warm water circulation aids outside." } },
            { id: id(), type: "cta", label: "Download Guide", props: { title: "Want the full Recipe Book?", primaryText: "Download PDF", variant: "dark" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-interactive-deep-dive-v1",
        name: "Interactive Deep-Dive",
        description: "Advanced layout with Table of Contents, Reading Progress, and interactive segments.",
        thumbnail: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=400",
        category: "interactive",
        pageType: "blog",
        tags: ["interactive", "deep-dive", "advanced"],
        difficulty: "advanced",
        use_case: "complex-topics",
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "reading_progress", label: "Reading Progress", props: {} },
            { id: id(), type: "hero", label: "Hero", props: { variant: "minimal", title: "Baby Blues vs. Postpartum Depression", backgroundImage: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=1920", badgeText: "MENTAL HEALTH" } },
            { id: id(), type: "table_of_contents", label: "ToC", props: { items: [{ text: "Understanding the Differences", href: "#" }, { text: "Intense Symptoms to Watch For", href: "#" }, { text: "When to Seek Professional Help", href: "#" }] } },
            { id: id(), type: "content", label: "Opening Context", props: { body: "We’ve all seen the idealized images of pregnancy and childbirth. But the reality for new mothers can be far more complex, with a kaleidoscope of emotions." } },
            { id: id(), type: "comparison", label: "Side-by-Side Analysis", props: { title: "Comparison Chart", options: [{ name: "Baby Blues", features: ["Lasts 2-3 weeks", "Mild mood swings", "Resolves on its own"] }, { name: "PPD", features: ["Lasts months", "Severe hopelessness", "Requires professional help"] }] } },
            { id: id(), type: "accordion", label: "Symptoms Deep Dive", props: { title: "Intense Symptoms", items: [{ title: "Persistent sadness", content: "Goes beyond occasional tearfulness into pervasive hopelessness." }, { title: "Loss of interest", content: "Activities and even caring for the baby become devoid of meaning." }, { title: "Extreme fatigue", content: "A profound sense of weariness persists even with adequate sleep." }] } },
            { id: id(), type: "author_profile", label: "Expert Profile", props: { name: "Dr. Megor Ikuenobe", bio: "Medical Director at Omugwo Academy and expert in maternal mental health.", avatar: "https://ui-avatars.com/api/?name=Dr+Megor" } },
            { id: id(), type: "faq", label: "Resource FAQ", props: { title: "Common Questions", faqs: [{ question: "Is it my fault?", answer: "Neither signifies weakness or failure. They are reactions to significant physical and emotional changes." }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-visual-breakdown-v1",
        name: "Visual Breakdown",
        description: "Image-heavy, block-based layout perfect for photo essays, infographics, or collections.",
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400",
        category: "visual",
        pageType: "blog",
        tags: ["visual", "bento", "infographic"],
        difficulty: "intermediate",
        use_case: "visual-learning",
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "minimal", title: "10 Essential Items for Your Postpartum Recovery Kit", backgroundImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920", badgeText: "CHECKLISTS" } },
            { id: id(), type: "bento_grid", label: "Bento Highlights", props: { title: "The Visual List", items: [{ title: "High-Waisted Underwear", description: "Critical for C-section recovery comfort." }, { title: "Peri Bottle", description: "For gentle cleansing without irritation." }, { title: "Nipple Cream", description: "Soothing relief for early breastfeeding." }, { title: "Water Bottle", description: "Hydration is the foundation of recovery." }] } },
            { id: id(), type: "gallery", label: "Visual Context", props: { columns: "3", images: [{ url: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800", caption: "Recovery Essentials" }, { url: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=800", caption: "The Village Kit" }] } },
            { id: id(), type: "features", label: "Grid Breakdown", props: { title: "Quick Usage Tips", columns: "3", features: [{ title: "Freeze Pads", description: "Aloe-soaked pad-sicles for relief.", icon: "layers" }, { title: "Meal Prep", description: "Cook in bulk before baby arrives.", icon: "shopping-bag" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-marketing-conversion-v1",
        name: "Lead Capture Hub",
        description: "Optimized for conversion, newsletter growth, and highlight products.",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400",
        category: "marketing",
        pageType: "blog",
        tags: ["marketing", "lead-gen", "conversion"],
        difficulty: "intermediate",
        use_case: "promotional-article",
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero_split", label: "Incentive Hero", props: { title: "Unlock the Secrets of Traditional Postpartum Care", subtitle: "Join 10,000+ mothers in our community and get our free guide.", heroImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800", badgeText: "EXCLUSIVE ACCESS" } },
            { id: id(), type: "content", label: "Value Proposition", props: { title: "Why join Omugwo Academy?", body: "Our mission has always been to democratize maternal health knowledge. We close the gap in postnatal education for women everywhere.\n\nOver the next six months, we are deploying physical learning stations in 12 major cities." } },
            { id: id(), type: "stats", label: "Trust Markers", props: { title: "The Impact of Our Village", stats: [{ value: "50+", label: "Partner Clinics" }, { value: "100k+", label: "Moms Supported" }, { value: "24/7", label: "Access Always" }] } },
            { id: id(), type: "newsletter", label: "Lead Capture", props: { title: "Don't Miss the Village Update", variant: "dark" } },
            { id: id(), type: "cta", label: "Bottom CTA", props: { title: "Apply for the Specialist Program", primaryText: "Go to Application" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-case-study-v1",
        name: "Impact Case Study",
        description: "Data-driven storytelling focused on results, growth, and transformation.",
        thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400",
        category: "analytical",
        pageType: "blog",
        tags: ["casestudy", "analytical", "impact"],
        difficulty: "advanced",
        use_case: "results-showcase",
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero_split", label: "Success Hero", props: { title: "From Overwhelmed to Confident: Ada's 12-Week Transformation", subtitle: "A deep dive into how the 'Omugwo Method' stabilized a first-time mother in Lagos.", heroImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800", badgeText: "CASE STUDY" } },
            { id: id(), type: "stats", label: "The Data", props: { stats: [{ value: "8hr", label: "Sleep/Night" }, { value: "100%", label: "Confidence" }, { value: "0", label: "Panic Attacks" }] } },
            { id: id(), type: "content", label: "The Challenge", props: { title: "Background", body: "Ada was struggling with severe sleep deprivation and conflicting advice from different families. She felt disconnected from her partner and worried about development." } },
            { id: id(), type: "timeline", label: "The Solution Flow", props: { title: "12-Week Roadmap", steps: [{ title: "Week 1: Boundaries", description: "Learning to communicate needs to visiting relatives." }, { title: "Week 6: Sleep Reg", description: "Implementation of gentle sleep associations." }, { title: "Week 12: Work Return", description: "Seamless transition built on a strong support system." }] } },
            { id: id(), type: "testimonials", label: "Customer Voice", props: { variant: "cards", testimonials: [{ name: "Ada O.", role: "First-time Mom", content: "Omugwo Academy gave me my life back. I went from crying every night to actually enjoying motherhood.", avatar: "https://ui-avatars.com/api/?name=Ada+O" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-opinion-v1",
        name: "Authority Insight",
        description: "leadership-focused layout with strong typography and focus on arguments.",
        thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=400",
        category: "strategy",
        pageType: "blog",
        tags: ["opinion", "oped", "strategy"],
        difficulty: "advanced",
        use_case: "thought-leadership",
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Strategic Hero", props: { variant: "minimal", title: "Why Digital Villages are the Future of African Maternal Health", backgroundImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1920", paddingY: "py-48" } },
            { id: id(), type: "content", label: "The Argument", props: { title: "The Shifting Landscape", body: "As urbanization continues to pull families away from their roots, we must build digital infrastructure that replicates the safety net of the traditional village.\n\nTechnology is not the enemy of tradition; it is the bridge that allows tradition to survive in a modern world.\n\nWe must move past the 'either/or' debate and embrace 'both/and' solutions." } },
            { id: id(), type: "quote", label: "Power Highlight", props: { text: "We are not losing our traditions; we are evolving how we protect them.", author: "Dr. Megor Ikuenobe" } },
            { id: id(), type: "cta", label: "Join the Debate", props: { title: "What's your take?", subtitle: "Join the discussion in our dedicated 'Future of Care' space.", primaryText: "Go to Space" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    }
];

import { Template } from "./types";

const id = () => Math.random().toString(36).substr(2, 9);

const NAV = { brandName: "Omugwo Academy", ctaText: "Start Learning", ctaLink: "/courses", variant: "light", paddingY: "py-4", containerSize: "max-w-7xl", menuItems: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Courses", href: "/courses" }, { label: "Community", href: "/community" }, { label: "Webinars", href: "/webinars" }, { label: "Contact", href: "/contact" }] };
const FTR = { brandName: "Omugwo Academy", variant: "dark", paddingY: "py-16", containerSize: "max-w-7xl", menuItems: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Courses", href: "/courses" }, { label: "Community", href: "/community" }, { label: "Webinars", href: "/webinars" }, { label: "Contact", href: "/contact" }] };

export const BLOG_TEMPLATES_EXTENDED: Template[] = [
    {
        id: "blog-standard-narrative-v1",
        name: "Standard Narrative Blog",
        description: "Classic blog layout with centered text and large hero image.",
        thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["narrative", "story", "standard"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Article Hero", props: { variant: "minimal", title: "The Hidden Wisdom of Omugwo: Why the First 40 Days Matter Most", backgroundImage: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1920", paddingY: "py-32", badgeText: "TRADITION & SCIENCE" } },
            { id: id(), type: "content", label: "Main Content", props: { title: "Introduction", body: "The Omugwo tradition is more than just a custom; it's a profound system of support that has nurtured African families for generations. In this article, we explore the deep psychological and physical benefits of this sacred time.\n\nFrom the meticulous preparation of nutritious meals like pepper soup and yam to the gentle guidance of an experienced mother or mother-in-law, every element of the Omugwo journey is designed to foster recovery and connection.\n\nStudies show that social support during the postpartum period significantly reduces the risk of postpartum depression. The Omugwo framework provides this support naturally, creating a village of care around the new mother.", backgroundColor: "#ffffff" } },
            { id: id(), type: "testimonials", label: "Expert Quote", props: { variant: "cards", columns: "1", testimonials: [{ name: "Dr. Megor Ikuenobe", role: "Founder", content: "\"The most powerful tool a new mother has is the support of a knowledgeable, caring community. Omugwo is the original community-based care model.\"", avatar: "https://ui-avatars.com/api/?name=Megor&background=random&size=100" }] } },
            { id: id(), type: "newsletter", label: "Newsletter", props: { title: "Join Our Weekly Wisdom", subtitle: "Get the latest on postnatal care and cultural traditions." } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-product-review-v1",
        name: "Product Review Template",
        description: "Optimized for reviewing baby gear, courses, or health products.",
        thumbnail: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["review", "gear", "recommendation"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero_split", label: "Review Hero", props: { title: "Is the Smart Bassinet Worth the Hype? An Honest Review for African Moms", subtitle: "We tested the latest in AI-powered sleep technology to see if it truly helps the Omugwo journey.", heroImage: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800", badgeText: "GEAR REVIEW" } },
            { id: id(), type: "comparison", label: "Pros & Cons", props: { title: "The Verdict", options: [{ name: "Pros", features: ["Gentle swaying motion mimics womb","Built-in white noise machine","Responsive app connectivity","Highly breathable mesh sides"] }, { name: "Cons", features: ["Significant financial investment","Large footprint in smaller bedrooms","Requires consistent Wi-Fi","Limited use case (up to 6 months)"] }] } },
            { id: id(), type: "pricing_table", label: "Where to Buy", props: { title: "Best Pricing", plans: [{ name: "Standard Model", price: "$1,299", features: "1-yr Warranty,Free Shipping,30-day Trial" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-step-by-step-v1",
        name: "Tutorial / Guide Page",
        description: "Clear, sequential layout for how-to articles and educational guides.",
        thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["tutorial", "guide", "how-to", "educational"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Guide Hero", props: { variant: "centered", title: "How to Prepare the Perfect Omugwo Pepper Soup", subtitle: "A step-by-step guide to the most vital postpartum meal in West Africa.", backgroundImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1920", ctaText: "Download Recipe Card" } },
            { id: id(), type: "timeline", label: "Steps", props: { title: "The Preparation Process", steps: [{ title: "Source Fresh Ingredients", description: "Choosing the best catfish or goat meat and authentic Uda and Uziza seeds." }, { title: "Spice Blend Mastery", description: "Grinding your spices to release the best aromas and healing properties." }, { title: "Slow Simmering", description: "Letting the flavors meld over low heat for maximum potency." }, { title: "Service & Presentation", description: "Serving hot with a side of boiled yam or plantain." }] } },
            { id: id(), type: "content", label: "Deep Dive", props: { title: "Why It Heals", body: "Each spice in Omugwo pepper soup has a specific purpose. Uda helps in uterine contraction, while Uziza aids digestion and metabolic function." } },
            { id: id(), type: "cta", label: "Call to Action", props: { title: "Want Personalized Nutrition Plans?", subtitle: "Join our 'Eat for Recovery' masterclass today.", primaryText: "Join the Class" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-interview-v1",
        name: "Expert Interview Layout",
        description: "Focus on dialogue, profiles, and curated expertise.",
        thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["interview", "expert", "profile"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero_split", label: "Expert Bio", props: { title: "Navigating Postpartum Anxiety with Dr. Amara Obi", subtitle: "A candid conversation about mental wellness, boundary setting, and the power of community.", heroImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800", badgeText: "EXPERT SERIES" } },
            { id: id(), type: "content", label: "The Interview", props: { title: "The Dialogue", body: "**Omugwo Academy:** Welcome Dr. Amara. What's the most common concern you hear from new mothers?\n\n**Dr. Amara Obi:** Often, it's the feeling of 'loss of self'. Mothers feel they've become purely a vessel for the baby. We work on reclaiming their identity while honoring their new role.\n\n**Omugwo Academy:** How does tradition help or hinder this?\n\n**Dr. Amara Obi:** It's a double-edged sword. Tradition provides a village, but sometimes that village brings 'unsolicited advice' that can spike anxiety. Setting healthy boundaries is key." } },
            { id: id(), type: "stats", label: "Quick Stats", props: { title: "The Impact of Anxiety", stats: [{ value: "1 in 7", label: "Moms Affected" }, { value: "85%", label: "See Improvement" }, { value: "100%", label: "Need Support" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-listicle-v1",
        name: "Bento Listicle Template",
        description: "Engaging grid-based layout for 'top 10' and collection style content.",
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["listicle", "tips", "curation", "bento"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "minimal", title: "10 Essential Items for Your Postpartum Recovery Kit", backgroundImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920", badgeText: "CHECKLISTS" } },
            { id: id(), type: "bento_grid", label: "The List", props: { items: [{ title: "High-Waisted Underwear", description: "Critical for C-section recovery and general comfort." }, { title: "Peri Bottle", description: "For gentle cleansing without irritation." }, { title: "Nipple Cream", description: "Soothing relief for the early days of breastfeeding." }, { title: "Quality Water Bottle", description: "Hydration is the foundation of recovery." }] } },
            { id: id(), type: "features", label: "Bonus Tips", props: { title: "Pro-Tips from Our Community", columns: "3", features: [{ title: "Freeze Pads", description: "Aloe-soaked pad-sicles for instant relief.", icon: "layers" }, { title: "Meal Prep", description: "Cook in bulk before the baby arrives.", icon: "shopping-bag" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-case-study-v1",
        name: "Success Case Study",
        description: "Data-driven, detailed story focused on results and transformations.",
        thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["casestudy", "results", "impact"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero_split", label: "Case Hero", props: { title: "From Overwhelmed to Confident: How the 'Omugwo Method' Transformed Ada's First Year", subtitle: "A deep dive into the 12-week journey of a first-time mother in Lagos.", heroImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800", badgeText: "CASE STUDY" } },
            { id: id(), type: "stats", label: "The Results", props: { stats: [{ value: "8", label: "Hours Sleep/Night" }, { value: "100%", label: "Confidence Score" }, { value: "0", label: "Panic Attacks" }] } },
            { id: id(), type: "content", label: "The Challenge", props: { title: "The Initial State", body: "Ada was struggling with severe sleep deprivation and conflicting advice from two different families. She felt disconnected from her partner and worried about her infant's development." } },
            { id: id(), type: "timeline", label: "The Transformation", props: { title: "The 12-Week Roadmap", steps: [{ title: "Week 1: Establishing Boundaries", description: "Ada learned to communicate her needs to visiting relatives." }, { title: "Week 6: Regulating Sleep", description: "Implementation of gentle sleep associations." }, { title: "Week 12: Returning to Work", description: "A seamless transition built on a strong support foundation." }] } },
            { id: id(), type: "cta", label: "Closing CTA", props: { title: "Achieve Your Own Results", primaryText: "Enroll in the Masterclass" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-recipe-page-v1",
        name: "Sacred Recipe Card",
        description: "Beautifully formatted recipe page with ingredients and instructions.",
        thumbnail: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["recipe", "nutrition", "postpartum"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Recipe Hero", props: { variant: "minimal", title: "Nurturing Yam & Catfish Pottage: The Omugwo Special", backgroundImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1920", badgeText: "SACRED RECIPES" } },
            { id: id(), type: "features", label: "Quick Info", props: { columns: "4", features: [{ title: "Prep Time", description: "20 mins", icon: "clock" }, { title: "Cook Time", description: "45 mins", icon: "flame" }, { title: "Servings", description: "4-6", icon: "user" }, { title: "Healing Factor", description: "High", icon: "heart" }] } },
            { id: id(), type: "content", label: "Ingredients", props: { title: "What You'll Need", body: "- 1 Small Tuber of Yam\n- 2 Medium-sized fresh catfish\n- 1 Onion, finely chopped\n- Ground Uziza and Uda seeds\n- Fresh scent leaves (Effirin)\n- Palm Oil (minimal amount)\n- Salt and Pepper to taste" } },
            { id: id(), type: "timeline", label: "Instructions", props: { title: "How to Cook", steps: [{ title: "Prepare the Yam", description: "Peel, dice, and wash the yam thoroughly." }, { title: "Boil the Base", description: "Start boiling the yam with just enough water to cover it." }, { title: "Add the Spice", description: "Integrate your spice blend and onion once the yam is halfway soft." }, { title: "The Finish", description: "Add the cleaned catfish and scent leaves. Simmer for 10 more minutes." }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-news-report-v1",
        name: "Official News Recap",
        description: "Professional layout for reporting platform news and industry updates.",
        thumbnail: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["news", "report", "official"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: { ...NAV, variant: "dark" } },
            { id: id(), type: "hero", label: "News Hero", props: { variant: "centered", title: "Omugwo Academy Partners with Lead Oak Foundation to Scale Impact", backgroundImage: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1920", badgeText: "PLATFORM NEWS" } },
            { id: id(), type: "content", label: "Article Body", props: { title: "Expanding the Village", body: "Lagos, Nigeria — We are thrilled to announce a strategic partnership that will see our courses integrated into maternal health clinics nationwide.\n\nThis initiative aims to close the gap in postnatal education for women who may not have immediate family support. Over the next six months, we will be deploying physical learning stations in 12 major cities.\n\n\"Our mission has always been to democratize maternal health knowledge,\" said Dr. Megor Ikuenobe during the press briefing." } },
            { id: id(), type: "stats", label: "Key Targets", props: { title: "Projected 2026 Goals", stats: [{ value: "50+", label: "Partner Clinics" }, { value: "100k+", label: "New Users" }, { value: "24/7", label: "Support Access" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-guest-post-v1",
        name: "Guest Contributor Page",
        description: "Classic layout with focus on author bio and community perspective.",
        thumbnail: "https://images.unsplash.com/photo-1544717297-fa154da09fcf?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["guest", "perspective", "community"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "minimal", title: "My Three Omugwos: Lessons from a Military Mom", backgroundImage: "https://images.unsplash.com/photo-1544717297-fa154da09fcf?auto=format&fit=crop&q=80&w=1920", badgeText: "GUEST STORY" } },
            { id: id(), type: "content", label: "The Story", props: { title: "A Life in Motion", body: "Being a military wife means your support system is often transient. Here is how I managed three postpartum recoveries while stationed in three different states." } },
            { id: id(), type: "team", label: "About the Author", props: { title: "Meet the Contributor", columns: "1", teamMembers: [{ name: "Folake Adebimpe", role: "Mother of 3 & Community Advocate", image: "https://ui-avatars.com/api/?name=Folake&background=random&size=100", bio: "Folake has been an active member of Omugwo Academy since 2024." }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-interactive-quiz-v1",
        name: "Interactive Quiz Blog",
        description: "Engage users with a checklist/quiz style content approach.",
        thumbnail: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["quiz", "interactive", "assessment"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Quiz Hero", props: { variant: "centered", title: "What Kind of Postpartum Support Do You Need?", subtitle: "Take our 2-minute assessment to build your ideal village.", backgroundImage: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "features", label: "The Questions", props: { title: "Check all that apply", columns: "2", features: [{ title: "I'm a first-time mom.", description: "Check if you need foundation basics.", icon: "check" }, { title: "I live away from home.", description: "Check if you need digital village support.", icon: "check" }, { title: "I value holistic health.", description: "Check if you want a blend of tradition & science.", icon: "check" }] } },
            { id: id(), type: "cta", label: "Get Your Result", props: { title: "Ready for your plan?", primaryText: "Get Assessment" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-podcast-transcript-v1",
        name: "Podcast Transcript Page",
        description: "Optimized for audio content with full readable transcripts.",
        thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["podcast", "audio", "transcript"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero_split", label: "Podcast Hero", props: { title: "EP 45: The Science of Bonding", subtitle: "Dr. Megor explains the neurological changes that happen in the first 48 hours.", heroImage: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800", badgeText: "TRANSCRIPT" } },
            { id: id(), type: "content", label: "Full Transcript", props: { title: "Read Along", body: "**[00:00:00] Intro Music...**\n\n**[00:01:22] Dr. Megor:** Welcome back to Beyond Birth. Today we are talking about Oxytocin—the love hormone.\n\n**[00:05:40] Guest:** Why is the skin-to-skin contact so vital specifically in the traditional Omugwo setting?..." } },
            { id: id(), type: "cta", label: "Listen Now", props: { title: "Prefer Listening?", primaryText: "Play on Spotify", secondaryText: "Play on Apple Podcasts" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-vlog-recap-v1",
        name: "Video Vlog Highlight",
        description: "Video-first layout for vlogs and workshop recordings.",
        thumbnail: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["video", "vlog", "workshop"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "video", label: "Featured Video", props: { title: "Day in the Life: An Omugwo Specialist", videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" } },
            { id: id(), type: "content", label: "Video Context", props: { title: "Behind the Scenes", body: "Join Nurse Tolani as she walks us through a typical day of supporting a new mother in the Lekki area." } },
            { id: id(), type: "gallery", label: "Workshop Photos", props: { title: "Snapshots from the Day", columns: "3" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-portfolio-gallery-v1",
        name: "Community Photo Essay",
        description: "Image-heavy layout for photo-essays and event galleries.",
        thumbnail: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["gallery", "photos", "community"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Gallery Hero", props: { variant: "minimal", title: "Portraits of Motherhood: A Visual Journey", backgroundImage: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=1920", badgeText: "PHOTO ESSAY" } },
            { id: id(), type: "gallery", label: "The Collection", props: { columns: "2", images: [{ url: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800", caption: "The Strength of Generations" }, { url: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=800", caption: "Quiet Moments" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-checklist-article-v1",
        name: "Interactive Checklists",
        description: "Focus on task completion and preparation.",
        thumbnail: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["checklist", "prepare", "tips"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Checklist Hero", props: { variant: "centered", title: "The Ultimate 30-Day Pre-Baby Checklist", subtitle: "Everything you need to do before the 'village' arrives.", backgroundImage: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "features", label: "The Tasks", props: { title: "Home Preparation", columns: "1", features: [{ title: "Stock the Pantry", description: "Buy yams, peppers, and healing spices in bulk.", icon: "shopping-bag" }, { title: "Sterilize the Space", description: "Deep clean the nursery and your recovery zone.", icon: "check-square" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-comparison-table-v1",
        name: "Detailed Comparison Post",
        description: "Optimized for side-by-side analysis of plans or methods.",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["comparison", "vs", "analysis"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "VS Hero", props: { variant: "minimal", title: "Traditional vs. Digital Omugwo: Which is Right for You?", backgroundImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "comparison", label: "The Breakdown", props: { title: "Side-by-Side Comparison", options: [{ name: "Traditional", features: ["Full-time in-person support","Immediate meal prep","Hands-on baby care"] }, { name: "Digital (Academy)", features: ["Access to medical experts","Flexible learning","No boundary setting issues"] }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-faq-article-v1",
        name: "Deep-Dive FAQ Guide",
        description: "Optimized for clear answers to common community questions.",
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["faq", "help", "answers"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "FAQ Hero", props: { variant: "centered", title: "Everything You Ever Wanted to Know About Postpartum Massage", subtitle: "From timing to technique, we answer your top 20 questions.", backgroundImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "faq", label: "Question & Answer Section", props: { variant: "accordion", faqs: [{ question: "When can I start postnatal massage?", answer: "Usually after 2-3 weeks for vaginal delivery, and 6-8 weeks for C-section, after consulting your doctor." }, { question: "Should I use hot water?", answer: "Traditional baths use warm water, which aids circulation, but avoid extreme heat." }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-resource-roundup-v1",
        name: "Monthly Resource Roundup",
        description: "Curated links and downloads for community members.",
        thumbnail: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["resources", "roundup", "links"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Roundup Hero", props: { variant: "minimal", title: "The October Village Roundup: 10 Tools Every Mom Needs", backgroundImage: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "features", label: "Digital Tools", props: { title: "Apps & Downloads", columns: "3", features: [{ title: "Sleep Tracker PDF", description: "Download for free and start tracking patterns.", icon: "download" }, { title: "Recipe Book", description: "Our top 12 postpartum meals.", icon: "book" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-travel-log-v1",
        name: "Personal Journey Log",
        description: "Narrative layout with itinerary/timeline markers.",
        thumbnail: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["journey", "travel", "log"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Journey Hero", props: { variant: "centered", title: "Baby's First Flight: A Lagos to London Story", backgroundImage: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "timeline", label: "The Trip", props: { title: "Itinerary Highlights", steps: [{ title: "Departure", description: "Navigating MMIA with a 3-month old." }, { title: "Mid-Flight", description: "Breastfeeding at 30,000 feet." }, { title: "Arrival", description: "Managing jet lag and building a new village." }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-opinion-piece-v1",
        name: "Strategic Opinion / Op-Ed",
        description: "Minimalist layout for leadership-focused opinion pieces.",
        thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["opinion", "oped", "strategy"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Opinion Hero", props: { variant: "minimal", title: "Why Digital Villages are the Future of African Maternal Health", backgroundImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "content", label: "The Argument", props: { title: "The Shifting Landscape", body: "As urbanization continues to pull families away from their roots, we must build digital infrastructure that replicates the safety net of the traditional village.\n\nTechnology is not the enemy of tradition; it is the bridge that allows tradition to survive in a modern world." } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "blog-webinar-recap-v1",
        name: "Workshop & Session Recap",
        description: "Summary for webinar attendees with slides and links.",
        thumbnail: "https://images.unsplash.com/photo-1540575861501-7ad058ed329d?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["recap", "webinar", "workshop"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "video", label: "The Session", props: { title: "Masterclass Replay: Sleep Foundations", videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" } },
            { id: id(), type: "features", label: "Key Takeaways", props: { title: "3 Things to Remember", columns: "3", features: [{ title: "Consistency is Key", description: "Start the routine at the same time daily.", icon: "clock" }, { title: "Environment Matters", description: "Keep it dark, cool, and quiet.", icon: "home" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "premium-blog-postpartum-depression",
        name: "Premium: Baby Blues vs PPD",
        description: "Versatile layout with comparison table, symptoms accordion, and expert profile.",
        thumbnail: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["premium", "mental-health", "interactive"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "reading_progress", label: "Reading Progress", props: {} },
            { id: id(), type: "breadcrumb", label: "Breadcrumb", props: { current: "Baby Blues vs. PPD" } },
            { id: id(), type: "hero", label: "Hero", props: { variant: "minimal", title: "Baby Blues vs. Postpartum Depression", backgroundImage: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=1920", badgeText: "MENTAL HEALTH" } },
            { id: id(), type: "table_of_contents", label: "ToC", props: { items: [{ text: "Distinguishing Between Baby Blues and Postpartum Depression", href: "#" }, { text: "Seeking Support and Understanding", href: "#" }, { text: "Navigating This Journey with Hope", href: "#" }] } },
            { id: id(), type: "content", label: "Intro", props: { body: "We’ve all seen the idealized images of pregnancy and childbirth: the radiant mother, the joyous arrival, the instant bond. But the reality for new mothers can be far more complex, with a kaleidoscope of emotions that extend beyond the picture-perfect portrayal." } },
            { id: id(), type: "comparison", label: "Comparison", props: { title: "Baby Blues vs. Postpartum Depression", options: [{ name: "Baby Blues", features: ["Lasts 2-3 weeks", "Mild mood swings", "Resolves on its own", "Related to sleep loss"] }, { name: "PPD", features: ["Lasts months", "Severe hopelessness", "Intense fatigue", "Requires professional help"] }] } },
            { id: id(), type: "accordion", label: "Symptoms", props: { title: "Intense PPD Symptoms", items: [{ title: "Persistent sadness or emptiness", content: "This goes beyond occasional tearfulness and manifests as a pervasive sense of hopelessness and despair." }, { title: "Loss of interest in activities", content: "Activities that were once enjoyed become devoid of meaning, including caring for the baby." }, { title: "Changes in sleep and appetite", content: "Difficulty sleeping or sleeping excessively, along with drastic changes in appetite." }, { title: "Excessive fatigue", content: "Even with adequate sleep, a profound sense of weariness persists." }] } },
            { id: id(), type: "pro_tip", label: "Expert Tip", props: { title: "Self-Care is Vital", content: "Sharing feelings, accepting help with caregiving tasks, and prioritizing self-care through adequate sleep and healthy eating can facilitate natural recovery." } },
            { id: id(), type: "author_profile", label: "Author", props: { name: "Dr. Megor", bio: "Medical Director at Omugwo Academy and expert in maternal mental health.", avatar: "https://ui-avatars.com/api/?name=Dr+Megor" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "premium-blog-birthing-positions",
        name: "Premium: Birthing Positions Guide",
        description: "Interactive guide using bento grids and position flows.",
        thumbnail: "https://images.unsplash.com/photo-1519446419071-70f806950275?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["premium", "birth", "positions"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "minimal", title: "Optimal Birthing Positions for the Second Stage", backgroundImage: "https://images.unsplash.com/photo-1519446419071-70f806950275?auto=format&fit=crop&q=80&w=1920", badgeText: "PREGNANCY & BIRTH" } },
            { id: id(), type: "content", label: "Intro", props: { body: "As expectant mothers approach the second stage of labor, understanding and exploring birthing positions become key factors in promoting both comfort and the efficiency of the pushing phase." } },
            { id: id(), type: "bento_grid", label: "Positions Grid", props: { title: "Diverse Range of Positions", items: [{ title: "Upright Positions", description: "Utilize gravity for natural descent. Includes standing, squatting, or using a birthing stool." }, { title: "Hands & Knees", description: "Relieves back pain and facilitates optimal fetal positioning for a wider pelvic outlet." }, { title: "Side-Lying", content: "Encourages effective contractions while offering rest." }, { title: "Supported Positions", description: "Using props or a birthing partner for stability and focus during pushing." }] } },
            { id: id(), type: "tabs", label: "Details", props: { title: "Detailed Benefits", items: [{ title: "Squatting Techniques", content: "Widens the pelvic opening and aligns the baby with the birth canal. Supported squatting adds stability." }, { title: "Water Birth", content: "Buoyancy alleviates pressure on joints and promotes weightlessness, enhancing relaxation." }] } },
            { id: id(), type: "cta", label: "CTA", props: { title: "Empower Your Birth Journey", primaryText: "Find a Birth Partner" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "premium-blog-contractions",
        name: "Premium: Contractions Guide",
        description: "Timeline-focused guide for early stage labor understanding.",
        thumbnail: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["premium", "labor", "timeline"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { title: "Understanding Contractions", backgroundImage: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "content", label: "Intro", props: { body: "The countdown to your baby’s grand entrance has officially begun! How do you know when it’s truly go time? The key lies in understanding your contractions." } },
            { id: id(), type: "comparison", label: "Braxton Hicks vs Real", props: { title: "Is it the Real Deal?", options: [{ name: "Braxton Hicks", features: ["Irregular and painless", "Nature's warmup", "Fades quickly"] }, { name: "Real Labor", features: ["Regular (every 5-10m)", "Intensifies over time", "Lasts 30-60 seconds"] }] } },
            { id: id(), type: "timeline", label: "Progression", props: { title: "Signs Labor is Near", events: [{ date: "Ongoing", title: "Regular Contractions", description: "Becoming more frequent and harder to talk through." }, { date: "Varies", title: "Pelvic Pressure", description: "A feeling of your baby pushing down like a bowling ball." }, { date: "Crisis Mode", title: "Water Breaking", description: "A dramatic gush or slow trickle of amniotic fluid." }] } },
            { id: id(), type: "pro_tip", label: "Early Stages", props: { title: "Onset & Frequency", content: "Early labor contractions are often mild sensations, like general tightening or menstrual cramps." } },
            { id: id(), type: "author_profile", label: "Author", props: { name: "Dr. Megor" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "premium-blog-csection",
        name: "Premium: C-Section Knowledge",
        description: "Data-driven grid layout for surgical complications and recovery.",
        thumbnail: "https://images.unsplash.com/photo-1538333921712-4f185858222e?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["premium", "surgery", "c-section"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "centered", title: "Caesarean Section Complications", backgroundImage: "https://images.unsplash.com/photo-1538333921712-4f185858222e?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "content", label: "Intro", props: { body: "A Caesarean section is a surgical procedure to deliver a baby through cuts in the mother’s abdomen and uterus. Although it can be safe, it is a major surgery and carries some risks." } },
            { id: id(), type: "grid", label: "Complications", props: { title: "Main Risks Involved", items: [{ title: "Infection", description: "Incision site can become infected. Treated with antibiotics." }, { title: "Haemorrhage", description: "Excessive bleeding during or after surgery. Can be life-threatening." }, { title: "Blood Clots", description: "Can form in the legs or lungs after surgery." }, { title: "Organ Injury", description: "Surgeon can injure other organs, such as the bladder or bowel." }] } },
            { id: id(), type: "accordion", label: "Baby & Future", props: { title: "Risks for Baby & Future pregnancies", items: [{ title: "Respiratory Problems", content: "Babies born by C-section are more likely to have respiratory problems as they don't push against the birth canal." }, { title: "Uterine Rupture", content: "Condition in which the uterus tears during labor or delivery in future pregnancies." }, { title: "Placenta Previa", content: "Placenta attaches to the wall of the uterus too close to the cervix." }] } },
            { id: id(), type: "pro_tip", label: "Tip", props: { title: "Talk to your Provider", content: "Always discuss the risks and benefits of a C-section before making a decision about your delivery." } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "premium-blog-final-stage",
        name: "Premium: Final Stage of Labor",
        description: "Sequential flow for placental delivery and postnatal start.",
        thumbnail: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["premium", "delivery", "placenta"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { title: "Navigating the Final Stage of Labor", backgroundImage: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "content", label: "Intro", props: { body: "The third stage of labor involves the delivery of the placenta. While typically shorter, it plays a vital role in ensuring both your and your baby’s health." } },
            { id: id(), type: "timeline", label: "Process", props: { title: "Understanding the Release", events: [{ date: "Stage 3", title: "Placental Separation", description: "Blood vessels constrict, causing the placenta to detach from the uterine wall." }, { date: "Minute 5-10", title: "Placental Delivery", description: " Midwife or doctor gently guides the placenta out of the birth canal." }] } },
            { id: id(), type: "checklist", label: "Body Support", props: { title: "Tips for Smooth Delivery", items: [{ text: "Conserve your energy between contractions.", checked: false }, { text: "Gentle massage and warm compresses.", checked: false }, { text: "Stay hydrated and consider a light snack.", checked: false }] } },
            { id: id(), type: "pro_tip", label: "Warning", props: { title: "Prevent Hemorrhage", content: "Delayed placental delivery increases the risk of hemorrhage and retained fragments increase infection risk." } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "premium-blog-pain-management",
        name: "Premium: Pain Management Toolkit",
        description: "Feature-rich toolkit for natural pain relief techniques.",
        thumbnail: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["premium", "pain-management", "toolkit"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "minimal", title: "Pain Management Techniques", backgroundImage: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "bento_grid", label: "Techniques", props: { title: "The Natural Toolkit", items: [{ title: "Breathing Exercises", description: "Rhythmic breathing techniques designed to promote relaxation and focus." }, { title: "Visualization", description: "Create a calming mental space envisioning a peaceful scene." }, { title: "Massage", description: "Counterpressure applied by birthing partners to alleviate tension." }, { title: "Movement", description: "Rocking, swaying, or changing positions to offer relief." }] } },
            { id: id(), type: "tabs", label: "More Options", props: { title: "Advanced Relief", items: [{ title: "Hydrotherapy", content: "Warm baths or showers ease muscular tension and promote relaxation." }, { title: "Hypnobirthing", content: "Self-hypnosis and relaxation techniques to reduce pain perception." }, { title: "Acupressure", content: "Applying gentle pressure to specific points to manage intensity." }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "premium-blog-fainting-fathers",
        name: "Premium: Fainting Fathers",
        description: "Engaging, lighthearted layout with flip cards and humorous CTAs.",
        thumbnail: "https://images.unsplash.com/photo-1536640712247-3a1f66c4a3f6?auto=format&fit=crop&q=80&w=400",
        category: "content",
        pageType: "blog",
        tags: ["premium", "fathers", "humor"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "centered", title: "Fainting Fathers: Delivery Room Drama", backgroundImage: "https://images.unsplash.com/photo-1536640712247-3a1f66c4a3f6?auto=format&fit=crop&q=80&w=1920" } },
            { id: id(), type: "quote", label: "Mom Says", props: { text: "Honey, I'm pushing a watermelon, not a fainting goat!", author: "A Warrior Queen Mom" } },
            { id: id(), type: "content", label: "The Story", props: { body: "Suddenly, a wave of dizziness washes over you, your legs turn to Jello, and you take a dramatic tumble that would make a fainting goat proud. Cue the nurses rushing with smelling salts." } },
            { id: id(), type: "flipCard", label: "Dad Types", props: { frontTitle: "Is it Weakness?", backTitle: "No, it's a badge of honor and a guaranteed source of family lore!" } },
            { id: id(), type: "grid", label: "Tips", props: { title: "Survival Tactics", items: [{ title: "Pre-game Snacks", description: "Avoid anything labeled 'extra spicy'." }, { title: "Funny Socks", description: "Distraction is key! Wear something weird." }, { title: "Supportive Team", description: "Ensure the nurses know you're 'at risk'." }, { title: "Laughter", description: "The best medicine for everyone involved." }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    }
];

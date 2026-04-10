import { Template } from "./types";

const id = () => Math.random().toString(36).substr(2, 9);

const NAV = { brandName: "Omugwo Academy", ctaText: "Start Learning", ctaLink: "/courses", variant: "light", paddingY: "py-4", containerSize: "max-w-7xl", menuItems: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Courses", href: "/courses" }, { label: "Community", href: "/community" }, { label: "Webinars", href: "/webinars" }, { label: "Contact", href: "/contact" }] };
const FTR = { brandName: "Omugwo Academy", variant: "dark", paddingY: "py-16", containerSize: "max-w-7xl", menuItems: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Courses", href: "/courses" }, { label: "Community", href: "/community" }, { label: "Webinars", href: "/webinars" }, { label: "Contact", href: "/contact" }] };

export const LAYOUT_TEMPLATES_EXTENDED: Template[] = [
    {
        id: "luxury-retreat-v1",
        name: "Luxury Wellness Retreat",
        description: "Premium, high-end layout for wellness centers and luxury retreats.",
        thumbnail: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["luxury", "wellness", "retreat", "premium"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: { ...NAV, variant: "transparent" } },
            { id: id(), type: "hero", label: "Hero", props: { variant: "centered", title: "Rediscover Your Inner Peace", subtitle: "An exclusive sanctuary for body, mind, and soul. Experience the pinnacle of luxury wellness in the heart of nature.", backgroundImage: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1920", fullHeight: true, showOverlay: true, overlayOpacity: 40, ctaText: "Book Your Escape", ctaLink: "/booking" } },
            { id: id(), type: "stats", label: "Experience Stats", props: { stats: [{ value: "500+", label: "Happy Guests" }, { value: "25", label: "Luxury Suites" }, { value: "10", label: "Specialized Therapists" }, { value: "100%", label: "Organic Menu" }], paddingY: "py-24" } },
            { id: id(), type: "features", label: "Our Sanctuaries", props: { title: "Designed for Tranquility", subtitle: "Every corner of our retreat is crafted to foster deep relaxation and rejuvenation.", columns: "3", features: [{ title: "Zen Garden Suites", description: "Minimalist design with breathtaking panoramic views and private terraces.", icon: "leaf" }, { title: "Holistic Spa", description: "Ancient healing traditions combined with modern wellness technology.", icon: "sparkles" }, { title: "Fine Organic Dining", description: "Farm-to-table culinary experiences curated by Michelin-star chefs.", icon: "utensils" }] } },
            { id: id(), type: "testimonials", label: "Guest Stories", props: { variant: "carousel", title: "Eternal Impressions", subtitle: "Hear from those who have transformed their lives at our sanctuary.", testimonials: [{ name: "Seraphina J.", role: "CEO, TechInnovate", content: "The most profound peace I've ever experienced. A truly transformative stay that cleared my mind and recharged my spirit.", avatar: "https://ui-avatars.com/api/?name=Seraphina&background=random&size=100" }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "tech-summit-v1",
        name: "Tech Summit Pro",
        description: "Modern, high-energy layout for technology conferences and summits.",
        thumbnail: "https://images.unsplash.com/photo-1540575861501-7ad058ed329d?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["tech", "conference", "event", "summit"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: { ...NAV, variant: "dark" } },
            { id: id(), type: "hero", label: "Summit Hero", props: { variant: "centered", title: "The Future of AI & Engineering", subtitle: "Join 5,000+ developers, designers, and innovators for the biggest tech event of the year.", backgroundImage: "https://images.unsplash.com/photo-1540575861501-7ad058ed329d?auto=format&fit=crop&q=80&w=1920", fullHeight: true, showOverlay: true, ctaText: "Register Now", ctaLink: "/register", badgeText: "JUNE 15-17, 2026 • LAGOS, NIGERIA" } },
            { id: id(), type: "countdown", label: "Event Countdown", props: { title: "Launching In", targetDate: "2026-06-15T09:00:00Z", backgroundColor: "#111827", textColor: "#ffffff" } },
            { id: id(), type: "team", label: "Keynote Speakers", props: { title: "World-Class Speakers", subtitle: "Learn from the visionaries shaping the future of technology.", columns: "4", teamMembers: [{ name: "Dr. Amara Okoro", role: "AI Research Lead at Google", image: "https://ui-avatars.com/api/?name=Amara&background=random&size=100" }, { name: "Jason Chen", role: "CTO, NextScale", image: "https://ui-avatars.com/api/?name=Jason&background=random&size=100" }] } },
            { id: id(), type: "webinar_agenda", label: "Summit Agenda", props: { title: "Level Up Your Knowledge", sessions: [{ title: "The State of Generative AI", speaker: "Dr. Amara Okoro", time: "Day 1, 10:00 AM" }, { title: "Scaling Distributed Systems", speaker: "Jason Chen", time: "Day 1, 1:30 PM" }] } },
            { id: id(), type: "footer", label: "Footer", props: { ...FTR, variant: "dark" } }
        ]
    },
    {
        id: "ecommerce-launch-v1",
        name: "Premium Product Launch",
        description: "Conversion-focused single product launch page with interactive blocks.",
        thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["ecommerce", "product", "launch", "minimal"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero_split", label: "Hero Split", props: { title: "Introducing the Lumen Watch", subtitle: "Precision engineering meets timeless design. The ultimate companion for the modern professional.", ctaText: "Pre-order Now", ctaLink: "/buy", heroImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800", imagePosition: "right", badgeText: "LIMITED EDITION" } },
            { id: id(), type: "features", label: "Product Specs", props: { title: "Excellence in Every Detail", columns: "4", features: [{ title: "Titanium Case", description: "Unmatched durability with a lightweight feel.", icon: "shield" }, { title: "Sapphire Crystal", description: "Scratch-resistant glass for crystal clear visibility.", icon: "eye" }, { title: "72-Hour Reserve", description: "Extended power for your most demanding days.", icon: "battery" }, { title: "Water Resistant", description: "Depth-tested to 100 meters for any adventure.", icon: "droplet" }] } },
            { id: id(), type: "gallery", label: "Lifestyle Shots", props: { columns: "3", images: [{ url: "https://images.unsplash.com/photo-1509192856041-35b86ccd352b?auto=format&fit=crop&q=80&w=800", caption: "At Home" }, { url: "https://images.unsplash.com/photo-1495856458515-0637185db551?auto=format&fit=crop&q=80&w=800", caption: "In Action" }] } },
            { id: id(), type: "pricing_table", label: "Select Your Style", props: { title: "Choose Your Lumen", plans: [{ name: "Classic Silver", price: "$499", features: "Silver Case,Leather Strap,2-Year Warranty" }, { name: "Pro Matte Black", price: "$649", features: "Black Titanium Case,Link Bracelet,5-Year Warranty", highlighted: true }] } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "fitness-wellness-v1",
        name: "Fitness & Vitality Hub",
        description: "Dynamic, motivating layout for fitness trainers and wellness coaches.",
        thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["fitness", "wellness", "coach", "active"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "split", title: "Stronger Every Day", subtitle: "Transform your physique and mindset with data-driven coaching and a supportive community.", ctaText: "Start My Trial", ctaLink: "/trial", heroImage: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800", align: "left" } },
            { id: id(), type: "stats", label: "Impact Stats", props: { stats: [{ value: "10k+", label: "Active Members" }, { value: "500+", label: "Workouts" }, { value: "15", label: "Expert Coaches" }], paddingY: "py-12" } },
            { id: id(), type: "course_grid", label: "Training Programs", props: { title: "Choose Your Path", columns: "3", courses: [{ title: "Foundations of Strength", description: "Master the basics of lifting.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400" }, { title: "Yoga for Flow", description: "Find your balance and flexibility.", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400" }] } },
            { id: id(), type: "testimonials", label: "Transformations", props: { title: "Real Results", columns: "2", testimonials: [{ name: "Marcus L.", role: "3-Month Program", content: "I've never felt more energetic and powerful. The personalized plan and coaching kept me on track even during busy weeks.", avatar: "https://ui-avatars.com/api/?name=Marcus&background=random&size=100" }] } },
            { id: id(), type: "cta", label: "Final Push", props: { title: "Your Journey Starts Today", subtitle: "Don't wait for Monday. Get instant access to all training programs now.", primaryText: "Join Now", primaryHref: "/join", variant: "solid", backgroundColor: "#7c3aed" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "agency-sleek-v1",
        name: "Sleek Digital Agency",
        description: "Modern, minimalist layout for creative and digital marketing agencies.",
        thumbnail: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["agency", "creative", "minimal", "modern"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: { ...NAV, variant: "light" } },
            { id: id(), type: "hero", label: "Hero", props: { variant: "centered", title: "We Design Experiences That Scale", subtitle: "A digital agency partner that bridges the gap between vision and reality for modern brands.", fullHeight: true, backgroundImage: "", backgroundColor: "#ffffff" } },
            { id: id(), type: "logo_cloud", label: "Clients", props: { title: "Trusted by Global Leaders" } },
            { id: id(), type: "bento_grid", label: "Capabilities", props: { title: "Full-Stack Creative Solutions", items: [{ title: "Branding", description: "Visual identities that resonate." }, { title: "Product Design", description: "Interfaces that solve problems." }, { title: "Growth Strategy", description: "Data-driven marketing." }] } },
            { id: id(), type: "gallery", label: "Our Work", props: { title: "Selected Projects", columns: "2" } },
            { id: id(), type: "cta", label: "Contact CTA", props: { title: "Ready to Start Your Project?", subtitle: "Let's build something extraordinary together.", primaryText: "Get in Touch", primaryHref: "/contact" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "restaurant-fine-v1",
        name: "Fine Dining & Registry",
        description: "Elegant, image-centric layout for high-end restaurants and culinary brands.",
        thumbnail: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["restaurant", "culinary", "elegant", "food"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: { ...NAV, variant: "transparent" } },
            { id: id(), type: "hero", label: "Hero", props: { variant: "centered", title: "Art You Can Taste", subtitle: "An immersive culinary journey celebrating seasonal flavors and avant-garde techniques.", backgroundImage: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920", fullHeight: true, showOverlay: true } },
            { id: id(), type: "content", label: "The Philosophy", props: { title: "From Soil to Soul", body: "We believe in the power of ingredients. Our menu is a tribute to the farmers, fishers, and foragers who make our mission possible.", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800", imagePosition: "left" } },
            { id: id(), type: "features", label: "The Experience", props: { columns: "3", features: [{ title: "Tasting Menu", description: "A 12-course exploration of the season's best.", icon: "utensils" }, { title: "Wine Cellar", description: "An curated collection of rare and vintage labels.", icon: "glass-water" }, { title: "Private Events", description: "Exclusive spaces for your most intimate celebrations.", icon: "users" }] } },
            { id: id(), type: "cta", label: "Reservations", props: { title: "Reserve Your Table", subtitle: "Join us for an unforgettable evening. Early booking is highly recommended.", primaryText: "Book Online", primaryHref: "/book" } },
            { id: id(), type: "footer", label: "Footer", props: { ...FTR, variant: "dark" } }
        ]
    },
    {
        id: "nonprofit-mission-v1",
        name: "Non-Profit Impact",
        description: "Story-driven layout focused on mission, impact, and donor engagement.",
        thumbnail: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["nonprofit", "charity", "mission", "impact"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "split", title: "Empowering Mothers, Scaling Villages", subtitle: "Join us in our mission to provide every child in Africa with a promising start through expert postnatal education and support.", heroImage: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800", ctaText: "Donate Now", badgeText: "OVER 15,000 FAMILIES SUPPORTED" } },
            { id: id(), type: "stats", label: "Our Impact", props: { stats: [{ value: "15k+", label: "Mothers Educated" }, { value: "12", label: "Countries" }, { value: "$2M+", label: "Resources Distributed" }], paddingY: "py-16" } },
            { id: id(), type: "timeline", label: "Our Journey", props: { title: "A Decade of Change", steps: [{ title: "Inception", description: "Founded Omugwo Academy in Lagos." }, { title: "Expansion", description: "Launched digital platform reaching 5 countries." }, { title: "Today", description: "Scaling to provide support across the continent." }] } },
            { id: id(), type: "testimonials", label: "Stories of Hope", props: { title: "The Lives We Touch", columns: "3" } },
            { id: id(), type: "cta", label: "Join the Mission", props: { title: "Be Part of the Solution", subtitle: "Your contribution directly funds education for expectant mothers in underserved communities.", primaryText: "Make a Donation", primaryHref: "/donate" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "app-showcase-v1",
        name: "Modern App Showcase",
        description: "Sleek, feature-rich landing page for mobile and web applications.",
        thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["app", "software", "mobile", "tech"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: { ...NAV, variant: "light" } },
            { id: id(), type: "hero", label: "Hero", props: { variant: "split", title: "Parenthood, Simplified.", subtitle: "All your courses, community, and expert support in one place. Download the Omugwo app today.", heroImage: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800", ctaText: "Download for iOS", secondaryCtaText: "Download for Android" } },
            { id: id(), type: "features", label: "App Features", props: { title: "Everything You Need", columns: "3", features: [{ title: "Offline Courses", description: "Learn even without internet.", icon: "download" }, { title: "Instant Support", description: "Chat with experts anytime.", icon: "message-circle" }, { title: "Smart Milestones", description: "Track your baby's growth.", icon: "check-circle" }] } },
            { id: id(), type: "video", label: "Product Demo", props: { title: "See How It Works", videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" } },
            { id: id(), type: "testimonials", label: "User Reviews", props: { variant: "cards", columns: "3" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    },
    {
        id: "real-estate-listing-v1",
        name: "Luxury Estate Listing",
        description: "Professional property listing layout for high-end real estate.",
        thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["realestate", "property", "luxury", "home"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: { ...NAV, variant: "transparent" } },
            { id: id(), type: "hero", label: "Property Hero", props: { variant: "centered", title: "The Serenity Estate", subtitle: "A masterfully designed architectural marvel in the heart of Lagos.", backgroundImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1920", fullHeight: true, showOverlay: true, ctaText: "Schedule a Tour" } },
            { id: id(), type: "stats", label: "Property Details", props: { stats: [{ value: "6", label: "Bedrooms" }, { value: "8", label: "Bathrooms" }, { value: "1,200", label: "Sq Meters" }, { value: "$4.5M", label: "Asking Price" }], paddingY: "py-12" } },
            { id: id(), type: "gallery", label: "Photo Tour", props: { title: "Explore the Space", columns: "3" } },
            { id: id(), type: "map", label: "Location", props: { title: "Prime Location", address: "Victoria Island, Lagos" } },
            { id: id(), type: "contact_form", label: "Inquiry", props: { title: "Interested in this Property?", subtitle: "Fill out the form and our lead agent will be in touch shortly." } },
            { id: id(), type: "footer", label: "Footer", props: { ...FTR, variant: "dark" } }
        ]
    },
    {
        id: "academy-home-v1",
        name: "Educational Academy Home",
        description: "Comprehensive home page for large educational platforms and academies.",
        thumbnail: "https://images.unsplash.com/photo-1523050335102-c88451b0f121?auto=format&fit=crop&q=80&w=400",
        category: "landing",
        pageType: "homepage",
        tags: ["academy", "education", "courses", "learning"],
        blocks: [
            { id: id(), type: "navigation", label: "Header", props: NAV },
            { id: id(), type: "hero", label: "Hero", props: { variant: "centered", title: "Modern Postnatal Education", subtitle: "Bridging tradition and science for a healthier motherhood journey.", backgroundImage: "https://images.unsplash.com/photo-1523050335102-c88451b0f121?auto=format&fit=crop&q=80&w=1920", fullHeight: false, ctaText: "Start Learning" } },
            { id: id(), type: "course_grid", label: "Featured Courses", props: { title: "Most Popular Programs", columns: "3", mode: "dynamic" } },
            { id: id(), type: "features", label: "Why Choose Us", props: { columns: "4", features: [{ title: "Expert-Led", description: "Courses designed by medical professionals.", icon: "award" }, { title: "Community", description: "Private support groups for every student.", icon: "users" }, { title: "Lifetime Access", description: "Learn at your own pace, forever.", icon: "clock" }, { title: "Mobile Friendly", description: "Study anywhere, on any device.", icon: "smartphone" }] } },
            { id: id(), type: "webinar_grid", label: "Live Workshops", props: { title: "Upcoming Live Sessions", columns: "3" } },
            { id: id(), type: "cta", label: "Final Call", props: { title: "Join 15,000+ Families", subtitle: "Start your journey to confident parenting today.", primaryText: "Create Free Account", primaryHref: "/register" } },
            { id: id(), type: "footer", label: "Footer", props: FTR }
        ]
    }
];

/**
 * Extended Blog Templates for Content Builder
 * Provides a showcase of the blog editor's capabilities with real content.
 */

import { createBlock } from './blockRegistry';
import type { UnifiedBlock, ContentTemplate } from './blocks';

// Helper to create blocks with simplified syntax for templates
const b = (type: any, content?: any, styles?: any, children?: UnifiedBlock[]) => 
  createBlock(type, { content, styles, children });

export const BLOG_LAYOUTS_EXTENDED: ContentTemplate[] = [
  {
    id: 'blog-layout-premium-article',
    name: 'The Ultimate Postnatal Survival Guide',
    description: 'A comprehensive, interactive guide featuring timelines, expert advice, and actionable steps for new mothers.',
    category: 'blog',
    mode: 'blog',
    isPremium: true,
    isFeatured: true,
    thumbnail: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800',
    tags: ['premium', 'interactive', 'featured'],
    blocks: [
      b('hero', { 
        heading: 'The First 40 Days: A Guide to Postnatal Bliss', 
        subheading: 'Navigating the "Fourth Trimester" with ancient wisdom and modern medical care in Nigeria.',
        ctaText: 'Start Your Recovery Plan',
        backgroundImage: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=2000'
      }, { textAlign: 'center', padding: { top: 120, bottom: 120, left: 24, right: 24 } }),
      
      b('container', {}, { padding: { top: 80, bottom: 80 }, maxWidth: '900px', margin: { x: 'auto' } }, [
        b('heading', { text: 'Traditional Omugwo Meets Modern Science', level: 2 }, { textAlign: 'center', marginBottom: '40px' }),
        
        b('columns', { columnCount: 2 }, {}, [
          b('container', {}, {}, [
            b('paragraph', { text: 'For generations, the practice of Omugwo has provided critical support for new mothers in Nigeria. Today, we bridge this traditional knowledge with evidence-based pediatric care.' }),
            b('paragraph', { text: 'Our research shows that mothers who receive cultural support combined with professional lactation guidance have a 45% higher success rate in exclusive breastfeeding.' })
          ]),
          b('image', { url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=600', alt: 'Mother and grandmother' })
        ]),

        b('spacer', { height: '60px' }),

        b('heading', { text: 'Your Recovery Timeline', level: 3 }),
        b('timeline', { 
          title: 'The Road to Recovery', 
          subtitle: 'What to expect in the first six weeks',
          items: [
            { title: 'Week 1: Rest & Bonding', description: 'Focus on healing and skin-to-skin contact.' },
            { title: 'Week 2: Establishing Routine', description: 'Baby begins to settle; focus on hydration.' },
            { title: 'Week 4: Emotional Check-in', description: 'Monitoring for signs of postpartum blues.' },
            { title: 'Week 6: Medical Clearance', description: 'Your first postpartum checkup with your OBGYN.' }
          ]
        }, {}),

        b('spacer', { height: '80px' }),

        b('quote', { 
          text: 'The strength of a mother is second to none. But even the strongest need a village.', 
          author: 'Dr. Megor Ikuenobe',
          authorRole: 'Founder, Omugwo Academy' 
        }),

        b('heading', { text: 'Interactive Checklist: Postnatal Essentials', level: 3 }),
        b('list', { 
          items: [
            'Traditional recovery soups (Nsala, Peppersoup)',
            'Ergonomic nursing pillow',
            'Sitz bath supplies',
            'Comfortable cotton postnatal wraps',
            'A curated support network of family and experts'
          ], 
          style: 'check' 
        }),

        b('spacer', { height: '40px' }),

        b('bento_grid', { 
          title: 'Expert Resources', 
          subtitle: 'Dive deeper into specialized topics' 
        }, {}),

        b('cta', { 
          heading: 'Ready for more expert guidance?', 
          buttonText: 'Explore Our Courses',
          description: 'Get lifetime access to our professional-led postnatal series.'
        }, { backgroundColor: '#4f46e5', textColor: '#ffffff', borderRadius: '24px' })
      ]),

      b('author_box', { 
        name: 'Dr. Chioma Okoro', 
        role: 'Maternal Health Specialist',
        bio: 'Dr. Chioma has helped over 5,000 Nigerian mothers navigate the first year of parenthood with her unique blend of traditional and modern practices.',
        avatar: 'https://ui-avatars.com/api/?name=Chioma&background=random&size=150' 
      })
    ]
  },
  {
    id: 'blog-layout-tutorial-pro',
    name: 'Masterclass: Postnatal Nutrition',
    description: 'A deep-dive tutorial layout optimized for educational content, including videos, recipes, and quizzes.',
    category: 'blog',
    mode: 'blog',
    isPremium: true,
    isFeatured: true,
    thumbnail: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
    tags: ['tutorial', 'education', 'nutrition'],
    blocks: [
      b('hero', { 
        heading: 'Eating for Two: Postnatal Edition', 
        subheading: 'Nourish your body and your baby with science-backed nutrition.',
        backgroundImage: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=2000',
        overlayOpacity: 0.6
      }, { height: '60vh' }),

      b('container', {}, { padding: { top: 60, bottom: 60 }, maxWidth: '800px', margin: { x: 'auto' } }, [
        b('tabs', {
          tabs: [
            { label: 'Traditional Foods', content: 'Focus on peppersoup and yam-based dishes for recovery.' },
            { label: 'Modern Nutrients', content: 'Ensuring adequate Vitamin D, Iron, and Omega-3 intake.' },
            { label: 'Hydration', content: 'Why you need 3-4 liters of water daily while breastfeeding.' }
          ]
        }, {}),

        b('heading', { text: 'How to Prepare Traditional Nsala Soup', level: 2 }),
        b('video', { 
          provider: 'youtube', 
          url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 
          caption: 'Watch Chef Amaka demonstrate the perfect Ofe Nsala.' 
        }),

        b('spacer', { height: '40px' }),

        b('heading', { text: 'Interactive Knowledge Check', level: 3 }),
        b('quiz', { 
          question: 'Which of these is the primary benefit of Uda seed in traditional recovery soups?', 
          options: [
            'Adds spice only', 
            'Helps contract the uterus', 
            'Changes the color of the soup', 
            'Acts as a sweetener'
          ], 
          correctAnswer: 1,
          explanation: 'Uda seed contains phytochemicals that aid in postpartum uterine contraction and cleansing.'
        }),

        b('spacer', { height: '40px' }),
        b('newsletter_signup', { 
          heading: 'Want more recipes?', 
          description: 'Join 10,000+ moms receiving weekly nutrition plans.' 
        })
      ])
    ]
  },
  {
    id: 'blog-layout-case-study',
    name: 'Real Story: Navigating First-Time Motherhood',
    description: 'A beautiful testimonial layout focused on authentic storytelling and social proof.',
    category: 'blog',
    mode: 'blog',
    isPremium: true,
    isFeatured: true,
    thumbnail: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800',
    tags: ['story', 'testimonial', 'featured'],
    blocks: [
      b('hero', { 
        heading: 'From Overwhelmed to Empowered', 
        subheading: 'Sarah\'s journey through the first three months of motherhood.',
        backgroundImage: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=2000'
      }),
      b('container', {}, { padding: { top: 60, bottom: 60 }, maxWidth: '800px', margin: { x: 'auto' } }, [
        b('testimonials', {
          testimonials: [
            { 
              name: 'Sarah Adeyemi', 
              role: 'First-time Mom', 
              content: 'Omugwo Academy gave me the village I didn\'t have in the city. The expert advice was my lifeline in the middle of the night.',
              avatar: 'https://ui-avatars.com/api/?name=Sarah&background=random&size=150'
            }
          ]
        }, {}),
        b('gallery', {
          images: [
            { url: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=400', caption: 'Early days bonding' },
            { url: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=400', caption: 'Celebrating milestones' }
          ]
        }, {}),
        b('social_proof', { text: 'Join 15,000+ Nigerian mothers choosing Omugwo Academy' })
      ])
    ]
  },
  {
    id: 'blog-layout-comparison',
    name: 'Breastfeeding vs. Formula: The Balanced Guide',
    description: 'A data-driven comparison layout to help parents make informed decisions.',
    category: 'blog',
    mode: 'blog',
    isPremium: true,
    isFeatured: true,
    thumbnail: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800',
    tags: ['guide', 'comparison', 'health'],
    blocks: [
      b('heading', { text: 'Infant Feeding: Understanding Your Choices', level: 1 }, { textAlign: 'center', padding: { top: 60 } }),
      b('container', {}, { maxWidth: '1000px', margin: { x: 'auto', top: 40, bottom: 40 } }, [
        b('comparison', {
          title: 'The Feeding Comparison',
          subtitle: 'Comparing nutritional profiles, convenience, and bonding.',
          items: [
            { feature: 'Nutrient Density', groupA: 'Living cells & antibodies', groupB: 'Fortified vitamins & minerals' },
            { feature: 'Digestibility', groupA: 'Optimized for infant gut', groupB: 'Can be harder to digest' },
            { feature: 'Convenience', groupA: 'Always ready, no prep', groupB: 'Requires bottle prep' }
          ]
        }, {}),
        b('accordion', {
          items: [
            { title: 'Is it okay to do both?', content: 'Yes, many parents use a combination approach (triple feeding or supplementation).' },
            { title: 'When should I consult a specialist?', content: 'If your baby is not gaining weight or you are experiencing significant pain.' }
          ]
        }, {})
      ])
    ]
  },
  {
      id: 'blog-layout-bento-showcase',
      name: 'Interior Feature: The Modern Nursery',
      description: 'A visually stunning bento grid layout for showcasing products or interior designs.',
      category: 'blog',
      mode: 'blog',
      isPremium: true,
      isFeatured: true,
      thumbnail: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
      tags: ['bento', 'lifestyle', 'products'],
      blocks: [
          b('heading', { text: 'Essentials for Your Minimalist Nursery', level: 1 }, { textAlign: 'center', padding: { top: 60 } }),
          b('bento_grid', { 
            title: 'Design Meets Function', 
            subtitle: 'Curated picks for a serene and safe environment.' 
          }, {}),
          b('cta', { heading: 'Shop the Collection', buttonText: 'Browse Store' })
      ]
  }
];

// Individual Templates (simplified versions)
export const BLOG_TEMPLATES_EXTENDED: ContentTemplate[] = [
    // 5 Health Templates
    {
        id: 'blog-temp-health-diet',
        name: 'Postnatal Nutrition 101',
        description: 'Actionable diet plan for new mothers.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['health', 'diet'],
        blocks: [b('heading', { text: 'The Recovery Plate', level: 1 }), b('paragraph', { text: 'Balance your macronutrients for optimal healing...' }), b('list', { items: ['Iron-rich leafy greens', 'Complex carbohydrates', 'Lean proteins'] })]
    },
    {
        id: 'blog-temp-health-yoga',
        name: '15-Min Postnatal Yoga',
        description: 'A gentle movement guide for core strengthening.',
        category: 'blog',
        mode: 'blog',
        isPremium: true,
        isFeatured: false,
        tags: ['health', 'yoga'],
        blocks: [b('heading', { text: 'Gentle Awakening', level: 1 }), b('video', { url: '#' }), b('features', { features: [{ title: 'Breathing' }, { title: 'Core' }] })]
    },
    {
        id: 'blog-temp-health-mental',
        name: 'Protecting Your Peace',
        description: 'Mental health resources for the postpartum period.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['health', 'mental'],
        blocks: [b('heading', { text: 'Navigating Emotions', level: 1 }), b('paragraph', { text: 'It is okay to ask for help.' }), b('quote', { text: 'Self-care is a necessity, not a luxury.' })]
    },
    {
        id: 'blog-temp-health-sleep',
        name: 'The Baby Sleep Guide',
        description: 'Sleep cycles and safe sleeping practices.',
        category: 'blog',
        mode: 'blog',
        isPremium: true,
        isFeatured: false,
        tags: ['health', 'sleep'],
        blocks: [b('heading', { text: 'Understanding Sleep Windows', level: 1 }), b('timeline', {}), b('paragraph', { text: 'Consistency builds better sleep habits.' })]
    },
    {
        id: 'blog-temp-health-hormones',
        name: 'Biological Changes Post-Birth',
        description: 'Explaining the "Fourth Trimester" changes.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['health', 'hormones'],
        blocks: [b('heading', { text: 'Your Hormonal Journey', level: 1 }), b('paragraph', { text: 'Your body is adapting to its new role.' })]
    },

    // 5 Traditional/Cultural Templates
    {
        id: 'blog-temp-trad-recipes',
        name: 'Healing Soups Collection',
        description: 'Traditional Nigerian recipes for postnatal recovery.',
        category: 'blog',
        mode: 'blog',
        isPremium: true,
        isFeatured: false,
        tags: ['traditional', 'recipes'],
        blocks: [b('heading', { text: 'Must-Have Traditional Soups', level: 1 }), b('list', { style: 'ordered', items: ['Ofe Nsala', 'Chicken Peppersoup', 'Yam Porridge (Ji Akpu)'] })]
    },
    {
        id: 'blog-temp-trad-omugwo',
        name: 'Omugwo Family Etiquette',
        description: 'Managing multigenerational support gracefully.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['traditional', 'omugwo'],
        blocks: [b('heading', { text: 'Navigating Modern Omugwo', level: 1 }), b('paragraph', { text: 'Setting expectations with visiting relatives.' }), b('accordion', {})]
    },
    {
        id: 'blog-temp-trad-herbal',
        name: 'African Herbal Wisdom',
        description: 'Safe use of traditional herbs.',
        category: 'blog',
        mode: 'blog',
        isPremium: true,
        isFeatured: false,
        tags: ['traditional', 'herbal'],
        blocks: [b('heading', { text: 'Safe Use of Traditional Herbs', level: 1 }), b('comparison', {}), b('paragraph', { text: 'Always inform your primary care provider.' })]
    },
    {
        id: 'blog-temp-trad-ceremonies',
        name: 'Naming Ceremony Planning',
        description: 'Celebrating your new arrival.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['traditional', 'ceremony'],
        blocks: [b('heading', { text: 'Planning Your Baby\'s Naming', level: 1 }), b('list', { items: ['Guest list', 'Catering', 'Outfit selection'] })]
    },
    {
        id: 'blog-temp-trad-wisdom',
        name: 'Pearls from Our Elders',
        description: 'Grandmother\'s advice for modern times.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['traditional', 'wisdom'],
        blocks: [b('heading', { text: 'The Wisdom of Generations', level: 1 }), b('quote', { text: 'A child is the wealth of the family.' })]
    },

    // 5 Financial/Career Templates
    {
        id: 'blog-temp-career-back',
        name: 'Work Re-entry Strategy',
        description: 'Practical steps for returning to the workforce.',
        category: 'blog',
        mode: 'blog',
        isPremium: true,
        isFeatured: false,
        tags: ['career', 'planning'],
        blocks: [b('heading', { text: 'Returning with Confidence', level: 1 }), b('timeline', {}), b('cta', { buttonText: 'Download the Planner' })]
    },
    {
        id: 'blog-temp-fin-budget',
        name: 'The Baby Budget Fix',
        description: 'Managing finances for growing families.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['finance', 'budget'],
        blocks: [b('heading', { text: 'Financial Planning for Dads', level: 1 }), b('table', {}), b('paragraph', { text: 'Small savings add up.' })]
    },
    {
        id: 'blog-temp-career-remote',
        name: 'Remote Working for Moms',
        description: 'Balancing baby and career at home.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['career', 'remote'],
        blocks: [b('heading', { text: 'Mastering the WFH Life', level: 1 }), b('list', {}), b('paragraph', { text: 'Focus on productivity windows.' })]
    },
    {
        id: 'blog-temp-fin-insurance',
        name: 'Navigating HMOs in Nigeria',
        description: 'Understanding your maternity coverage.',
        category: 'blog',
        mode: 'blog',
        isPremium: true,
        isFeatured: false,
        tags: ['finance', 'insurance'],
        blocks: [b('heading', { text: 'Understanding Your Coverage', level: 1 }), b('comparison', {}), b('list', {})]
    },
    {
        id: 'blog-temp-career-skill',
        name: 'Upskilling During Leave',
        description: 'High-impact learning on your own time.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['career', 'skills'],
        blocks: [b('heading', { text: 'The Learning Mom', level: 1 }), b('features', {}), b('cta', { buttonText: 'Explore Free Courses' })]
    },

    // 5 Community/Social Templates
    {
        id: 'blog-temp-soc-village',
        name: 'Digital Support Circles',
        description: 'Finding community online.',
        category: 'blog',
        mode: 'blog',
        isPremium: true,
        isFeatured: false,
        tags: ['social', 'community'],
        blocks: [b('heading', { text: 'Building Your Virtual Village', level: 1 }), b('map', {}), b('testimonials', {})]
    },
    {
        id: 'blog-temp-soc-partner',
        name: 'The Partner Toolkit',
        description: 'Empowering fathers and partners.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['social', 'partner'],
        blocks: [b('heading', { text: 'Support Strategies for Partners', level: 1 }), b('quiz', {}), b('paragraph', { text: 'Shared active parenting improves family wellbeing.' })]
    },
    {
        id: 'blog-temp-soc-boundaries',
        name: 'Polite Boundaries Guide',
        description: 'Managing visitors and unsolicited advice.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['social', 'boundaries'],
        blocks: [b('heading', { text: 'Setting Kind Boundaries', level: 1 }), b('accordion', {})]
    },
    {
        id: 'blog-temp-soc-events',
        name: 'Host a Virtual Playdate',
        description: 'Socializing safely with infants.',
        category: 'blog',
        mode: 'blog',
        isPremium: false,
        isFeatured: false,
        tags: ['social', 'events'],
        blocks: [b('heading', { text: 'Digital Connection for Moms', level: 1 }), b('list', {}), b('gallery', {})]
    },
    {
        id: 'blog-temp-soc-online',
        name: 'Parenting in the Digital Age',
        description: 'Privacy and social media best practices.',
        category: 'blog',
        mode: 'blog',
        isPremium: true,
        isFeatured: false,
        tags: ['social', 'online'],
        blocks: [b('heading', { text: 'Digital Stewardship', level: 1 }), b('paragraph', { text: 'Protecting your baby\'s digital footprint.' }), b('cta', {})]
    }
];

export const ALL_BLOG_TEMPLATES_EXTENDED = [
    ...BLOG_LAYOUTS_EXTENDED,
    ...BLOG_TEMPLATES_EXTENDED
];

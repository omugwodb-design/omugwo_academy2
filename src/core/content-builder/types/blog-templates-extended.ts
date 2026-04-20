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
  },
  {
      id: "premium-blog-postpartum-depression",
      name: "Baby Blues vs PPD",
      description: "Versatile layout with comparison table, symptoms accordion, and expert profile.",
      category: "blog",
      mode: "blog",
      isPremium: true,
      thumbnail: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=400",
      tags: ["premium", "mental-health", "interactive"],
      blocks: [
          b('reading_progress', {}),
          b('breadcrumb', { current: "Baby Blues vs. PPD" }),
          b('hero', { variant: "minimal", heading: "Baby Blues vs. Postpartum Depression", backgroundImage: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=1920", badgeText: "MENTAL HEALTH" }),
          b('table_of_contents', { items: [{ text: "Distinguishing Between Baby Blues and Postpartum Depression", href: "#" }, { text: "Recognizing the Intense Symptoms of PPD", href: "#" }, { text: "Seeking Support and Expert Advice", href: "#" }] }),
          b('paragraph', { text: "We’ve all seen the idealized images of pregnancy and childbirth: the radiant mother, the joyous arrival, the instant bond. But the reality for new mothers can be far more complex, with a kaleidoscope of emotions that extend beyond the picture-perfect portrayal. While some mothers experience a smooth transition, others may encounter a period of emotional upheaval known as postpartum mood changes." }),
          b('comparison', { 
            title: "Distinguishing Between the Two", 
            options: [
              { name: "Baby Blues", features: ["Affects 50–75% of new mothers", "Mild mood swings, tearfulness, and anxiety", "Typically resolves within 2-3 weeks", "Linked to hormonal shifts & sleep loss"] }, 
              { name: "Postpartum Depression", features: ["Persistent sadness or empty mood", "Lasts for weeks or months", "Severe intensity and hopelessness", "Requires professional medical help"] }
            ] 
          }),
          b('accordion', { 
            title: "Intense Symptoms of PPD", 
            items: [
              { title: "Persistent sadness or 'empty' mood", content: "This goes beyond occasional tearfulness and manifests as a pervasive sense of hopelessness and despair." }, 
              { title: "Loss of interest or pleasure in activities", content: "Activities that were once enjoyed become devoid of meaning, including caring for the baby." }, 
              { title: "Significant changes in sleep or appetite", content: "Difficulty sleeping (even when baby sleeps) or sleeping excessively, along with drastic changes in appetite." },
              { title: "Excessive fatigue or loss of energy", content: "Even with adequate sleep, a profound sense of weariness and exhaustion persists." },
              { title: "Difficulty bonding with the baby", content: "Feeling detached from the baby, lacking the expected emotional connection or joy." },
              { title: "Thoughts of self-harm", content: "In severe cases, mothers may experience thoughts of harming themselves or their baby, requiring immediate intervention." }
            ] 
          }),
          b('pro_tip', { title: "You Are Not Alone", content: "PPD is treatable, and with the right support, most mothers can experience a full and joyous recovery. Sharing your feelings and accepting help are the first steps Toward healing." }),
          b('author_box', { name: "Dr. Megor", role: "Medical Director", bio: "Medical Director at Omugwo Academy and expert in maternal mental health with over 15 years of experience.", avatar: "https://ui-avatars.com/api/?name=Dr+Megor" })
      ]
  },
  {
      id: "premium-blog-birthing-positions",
      name: "Birthing Positions Guide",
      description: "Interactive guide using bento grids and position flows.",
      category: "blog",
      mode: "blog",
      isPremium: true,
      thumbnail: "https://images.unsplash.com/photo-1519446419071-70f806950275?auto=format&fit=crop&q=80&w=400",
      tags: ["premium", "birth", "positions"],
      blocks: [
          b('hero', { variant: "minimal", heading: "Optimal Birthing Positions for the Second Stage", backgroundImage: "https://images.unsplash.com/photo-1519446419071-70f806950275?auto=format&fit=crop&q=80&w=1920", badgeText: "PREGNANCY & BIRTH" }),
          b('paragraph', { text: "As expectant mothers approach the second stage of labor, also known as the pushing phase, understanding and exploring birthing positions become key factors in promoting both comfort and the efficiency of the birthing process. This resource delves into the diverse range of positions designed to empower you during this transformative stage." }),
          b('bento_grid', { 
            title: "Diverse Range of Birthing Positions", 
            items: [
              { title: "Upright Positions", description: "Standing, squatting, or using a birthing stool utilize gravity for a more natural descent and reduced perineum pressure." }, 
              { title: "Hands and Knees", description: "This position can alleviate back pain and facilitate optimal fetal positioning for a wider pelvic outlet." }, 
              { title: "Side-Lying", description: "Ideal for rest between contractions, this position encourages effective contractions while offering relaxation." }, 
              { title: "Water Birth", description: "The buoyancy of warm water alleviates pressure on joints and promotes a sense of weightlessness, enhancing relaxation." }
            ] 
          }),
          b('tabs', { 
            title: "Core Pushing Techniques", 
            items: [
              { title: "Deep Squatting", content: "Widens the pelvic opening and aligns the baby with the birth canal. Supported squatting with a partner or bar provides added stability." }, 
              { title: "Supported Positions", content: "Explore supported positions with the use of props or a birthing partner, allowing you to focus on pushing with confidence." }
            ] 
          }),
          b('pro_tip', { title: "Gravity is Your Friend", content: "Upright positions can reduce the duration of the second stage of labor by allowing the baby's weight to assist the cervix in opening." }),
          b('cta', { heading: "Prepare for Your Journey", buttonText: "Download Birth Plan Template", buttonUrl: "/resources/birth-plan" })
      ]
  },
  {
      id: "premium-blog-contractions",
      name: "Contractions Timeline",
      description: "Timeline-focused guide for early stage labor understanding.",
      category: "blog",
      mode: "blog",
      isPremium: true,
      thumbnail: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=400",
      tags: ["premium", "labor", "timeline"],
      blocks: [
          b('reading_progress', {}),
          b('breadcrumb', { current: "Understanding Contractions" }),
          b('hero', { heading: "Understanding Contractions and Early Stage Labor", backgroundImage: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=1920" }),
          b('paragraph', { text: "The countdown to your baby’s grand entrance has officially begun! Waiting for natural labor to kick in is the safest and healthiest option. But how do you know when it’s truly go time? The key lies in understanding your contractions and the signs that labor is knocking on your door." }),
          b('comparison', { 
            title: "Braxton Hicks vs. The Real Deal", 
            options: [
              { name: "Braxton Hicks", features: ["Irregular timing", "Painless or mild intensity", "Often fade quickly", "Nature's warmup"] }, 
              { name: "Labor Contractions", features: ["Occur every 5-10 minutes", "Gradually more frequent", "Increase in intensity", "Last 30-60 seconds"] }
            ] 
          }),
          b('timeline', { 
            title: "Signs Labor is Approaching", 
            events: [
              { date: "The Bloody Show", title: "Pinkish Mucus", description: "A discharge with streaks of blood signaling the cervix is loosening." }, 
              { date: "Water Breaking", title: "Amniotic Fluid", description: "A dramatic gush or a slow trickle of amniotic fluid." }, 
              { date: "Pelvic Pressure", title: "Bowling Ball Effect", description: "A feeling of your baby pushing down heavily on the pelvic region." },
              { date: "Nesting Urge", title: "Preparation Frenzy", description: "The sudden urge to clean and prepare your home for the baby." }
            ] 
          }),
          b('pro_tip', { title: "Onset & Frequency", content: "Early labor contractions are often mild sensations, like general tightening or menstrual cramps. When they become regular and impossible to talk through, it's time to call your doctor." }),
          b('newsletter_signup', { heading: "Never Miss an Update", subheading: "Get our early labor survival guide directly in your inbox." })
      ]
  },
  {
      id: "premium-blog-csection",
      name: "C-Section Knowledge",
      description: "Informative layout about surgery risks and recovery.",
      category: "blog",
      mode: "blog",
      isPremium: true,
      thumbnail: "https://images.unsplash.com/photo-1538333921712-4f185858222e?auto=format&fit=crop&q=80&w=400",
      tags: ["premium", "surgery", "recovery"],
      blocks: [
          b('reading_progress', {}),
          b('hero', { heading: "Caesarean Section Complications and Recovery", backgroundImage: "https://images.unsplash.com/photo-1538333921712-4f185858222e?auto=format&fit=crop&q=80&w=1920" }),
          b('paragraph', { text: "A Caesarean section is a major surgery and carries some risks. Although a C-section can be a safe and effective way to deliver a baby, it's important to understand the potential complications during the postpartum period. This knowledge allows for better preparation and swifter action if any concerns arise." }),
          b('grid', { 
            title: "Potential Surgical Complications", 
            items: [
              { title: "Infection Risks", description: "The incision site can become infected, usually requiring antibiotics. Fever and increased pain are common signs." }, 
              { title: "Hemorrhage", description: "Excessive bleeding during or after surgery is a rare but serious risk that medical teams are highly trained to manage." }, 
              { title: "Blood Clots", description: "Extended inactivity post-surgery can lead to clots in the legs or lungs, necessitating early mobilization." }, 
              { title: "Organ Injury", description: "During the procedure, surgeons can occasionally touch or slightly injure the bladder or bowel." }
            ] 
          }),
          b('accordion', { 
            title: "Long-term & Future Considerations", 
            items: [
              { title: "Respiratory problems for the baby", content: "Babies born by C-section are more likely to have temporary respiratory problems as they don’t experience the pressure of the birth canal." }, 
              { title: "Placenta Previa in future pregnancies", content: "A condition where the placenta attaches to the uterine wall too close to the cervix, often near the previous scar." }, 
              { title: "Placental Abruption", content: "An increased risk of the placenta separating before birth in subsequent pregnancies." },
              { title: "Uterine Rupture Risk", content: "A very rare but serious condition where the uterus tears along the previous incision line during future labor." }
            ] 
          }),
          b('pro_tip', { title: "Early Mobilization", content: "Walking as soon as you are cleared by your doctor significantly reduces the risk of blood clots and aids in overall recovery." }),
          b('author_box', { name: "Dr. Megor", role: "Surgical Consultant", bio: "Consultant in Maternal-Fetal Medicine with a focus on surgical recovery and risk mitigation." })
      ]
  },
  {
      id: "premium-blog-final-labor",
      name: "Final Stage Labor",
      description: "Sequential guide on delivering the placenta.",
      category: "blog",
      mode: "blog",
      isPremium: true,
      thumbnail: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400",
      tags: ["premium", "birth", "stages"],
      blocks: [
          b('reading_progress', {}),
          b('hero', { heading: "Navigating the Third Stage of Labor: The Placenta", backgroundImage: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1920" }),
          b('paragraph', { text: "The third stage of labor involves the delivery of the placenta, the organ that has nourished your baby throughout pregnancy. While typically shorter than the previous stages, it plays a vital role in ensuring both your and your baby’s health. Understanding the process and how to support your body can lead to a more positive recovery experience." }),
          b('timeline', { 
            title: "The Placental Delivery Process", 
            events: [
              { date: "Step 1: Separation", title: "Vessel Constriction", description: "Uterine networking vessels constrict, causing the placenta to detach from the uterine wall." }, 
              { date: "Step 2: Readiness", title: "Uterine Cramping", description: "A sudden gush of blood and localized cramping indicate the placenta is ready for expulsion." }, 
              { date: "Step 3: Delivery", title: "Active Expulsion", description: "Your care provider will gently guide the placenta out of the birth canal, usually within 5–10 minutes." }
            ] 
          }),
          b('checklist', { 
            title: "Why it Matters & Support Tips", 
            items: [
              { text: "Prevention of postpartum hemorrhage (excessive bleeding)", checked: true }, 
              { text: "Reduced risk of infection from retained fragments", checked: true }, 
              { text: "Support uterine contraction for natural recovery", checked: true }, 
              { text: "Gentle uterine massage can facilitate the process", checked: false },
              { text: "Warm compresses on the abdomen for comfort", checked: false }
            ] 
          }),
          b('pro_tip', { title: "The Golden Hour", content: "Skin-to-skin contact immediately after birth releases oxytocin, which naturally assists in uterine contractions and placental delivery." })
      ]
  },
  {
      id: "premium-blog-pain-management",
      name: "Pain Management",
      description: "Toolkit of natural pain relief techniques during pushing.",
      category: "blog",
      mode: "blog",
      isPremium: true,
      thumbnail: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400",
      tags: ["premium", "pain-management", "natural-birth"],
      blocks: [
          b('reading_progress', {}),
          b('hero', { heading: "Effective Pain Management for the Pushing Phase", backgroundImage: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=1920" }),
          b('paragraph', { text: "Understanding effective pain management techniques becomes essential for a more empowered and positive birthing experience. While every birth is unique, having a toolkit of natural techniques specifically tailored to the pushing phase can make a significant difference in your ability to manage intensity and focus." }),
          b('bento_grid', { 
            title: "Your Pushing Phase Toolkit", 
            items: [
              { title: "Breathing Exercises", description: "Controlled rhythmic breathing helps manage pain, reduce overall tension, and enhance oxygen flow." }, 
              { title: "Visualization", description: "Creating a calming mental space and envisioning the baby descending can shift your focus." }, 
              { title: "Massage & Counterpressure", description: "Applied by birthing partners to the lower back, this can alleviate severe muscle tension." }, 
              { title: "Rhythmic Movement", description: "Rocking, swaying, or changing positions helps the baby navigate the pelvis and offers distraction." }
            ] 
          }),
          b('tabs', { 
            title: "Holistic & Professional Techniques", 
            items: [
              { title: "Hydrotherapy", content: "Warm baths or specialized birthing pools ease muscular tension and reduce the perception of pain through weightlessness." }, 
              { title: "Hypnobirthing", content: "Self-hypnosis and deep relaxation techniques used to shift focus and maintain a calm nervous system." }, 
              { title: "Acupressure", content: "Applying gentle, targeted pressure to specific areas, like the hands or feet, to manage contraction intensity." }
            ] 
          }),
          b('pro_tip', { title: "Practice Makes Progress", content: "Experiment with these techniques during your pregnancy to find which ones resonate most with your body before labor begins." })
      ]
  },
  {
      id: "premium-blog-fainting-fathers",
      name: "Fainting Fathers",
      description: "A lighthearted and humorous guide for delivery room partners.",
      category: "blog",
      mode: "blog",
      isPremium: true,
      thumbnail: "https://images.unsplash.com/photo-1536640712247-3a1f66c4a3f6?auto=format&fit=crop&q=80&w=400",
      tags: ["premium", "family", "humor"],
      blocks: [
          b('reading_progress', {}),
          b('hero', { heading: "Fainting Fathers: A Hilarious Guide to Survival", backgroundImage: "https://images.unsplash.com/photo-1536640712247-3a1f66c4a3f6?auto=format&fit=crop&q=80&w=1920", badgeText: "FAMILY & LIFESTYLE" }),
          b('quote', { text: "Honey, I'm pushing a watermelon, not a fainting goat! Just stay upright and keep the water bottle ready.", author: "Every Warrior Mom Under Pressure" }),
          b('paragraph', { text: "Childbirth – a symphony of emotions, a testament to human strength, and for some dads, a potential fainting ground. Dads, fainting in the delivery room isn’t a sign of weakness, it’s a badge of honor and a guaranteed source of family lore for years to come. Here's how to navigate the drama with a smile." }),
          b('grid', { 
            title: "Drama Survival Tactics for Dads", 
            items: [
              { title: "Pre-game Snacks", description: "Avoid anything labeled 'extra spicy' or heavy. You want to maintain your stamina without stomach drama." }, 
              { title: "Smelling Salts", description: "The absolute classic for a reason. Have some in your pocket just in case the sight of blood gets real." }, 
              { title: "The Funny Sock Strat", description: "Wear distracting socks. Maybe the baby arrives with a front-row view of some pizza-patterned cotton." }, 
              { title: "Laughter Therapy", description: "Keep the mood light. A well-timed joke can be the best pain relief for mom and a stabilizer for you." }
            ] 
          }),
          b('cta', { heading: "Embrace the Fatherhood Journey", buttonText: "Read More Partner Tips", buttonUrl: "/community/partners" }),
          b('pro_tip', { title: "Stay Grounded", content: "If you feel lightheaded, sit down immediately. It's better to be sitting on a chair than lying on the floor!" })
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

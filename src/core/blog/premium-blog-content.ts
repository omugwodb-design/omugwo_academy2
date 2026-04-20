import { UnifiedBlock } from "../content-builder/types/blocks";

const id = () => Math.random().toString(36).substr(2, 9);

export const PREMIUM_BLOG_POSTS_LAYOUTS: Record<string, UnifiedBlock[]> = {
  "baby-blues-vs-ppd": [
    { id: id(), type: 'reading_progress', content: {} },
    { id: id(), type: 'breadcrumb', content: { current: 'Baby Blues vs. PPD' } },
    { id: id(), type: 'hero', content: { 
      variant: 'minimal', 
      title: 'Baby Blues vs. Postpartum Depression', 
      backgroundImage: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=1920',
      badgeText: 'MENTAL HEALTH'
    }},
    { id: id(), type: 'table_of_contents', content: {
      items: [
        { text: 'Distinguishing Between the Two', href: '#comparison' },
        { text: 'Symptoms of PPD', href: '#symptoms' },
        { text: 'Seeking Support', href: '#support' }
      ]
    }},
    { id: id(), type: 'paragraph', content: { text: "We’ve all seen the idealized images of pregnancy and childbirth: the radiant mother, the joyous arrival, the instant bond. But the reality for new mothers can be far more complex, with a kaleidoscope of emotions that extend beyond the picture-perfect portrayal. While some mothers experience a smooth transition, others may encounter a period of emotional upheaval known as postpartum mood changes." } },
    { id: id(), type: 'comparison', content: { 
      title: 'Baby Blues vs. the Real Deal',
      options: [
        { name: 'Baby Blues', features: ['50-75% of new mothers','Mild mood swings, tearfulness, and anxiety','Typically resolves in 2-3 weeks','Hormonal fluctuations & sleep loss'] },
        { name: 'Postpartum Depression', features: ['Persistent sadness or emptiness','Lasts weeks or months','Intense sadness and hopelessness','Requires professional help'] }
      ]
    }},
    { id: id(), type: 'heading', content: { text: 'Recognizing the Symptoms', level: 2 } },
    { id: id(), type: 'accordion', content: { 
      title: 'Common PPD Manifestations',
      items: [
        { title: 'Persistent sadness or emptiness', content: 'This goes beyond occasional tearfulness and manifests as a pervasive sense of hopelessness and despair.' },
        { title: 'Loss of interest or pleasure', content: 'Activities that were once enjoyed become devoid of meaning, including caring for the baby.' },
        { title: 'Significant changes in sleep/appetite', content: 'Difficulty sleeping or sleeping excessively, along with drastic changes in appetite.' },
        { title: 'Excessive fatigue or exhaustion', content: 'Even with adequate sleep, a profound sense of weariness persists.' },
        { title: 'Difficulty bonding', content: 'Feeling detached from the baby, lacking the expected emotional connection.' }
      ]
    }},
    { id: id(), type: 'pro_tip', content: { title: "Seeking Support", content: "Remember, you are not alone in this. By sharing your experiences, seeking guidance, and prioritizing your well-being, you can overcome these challenges." } },
    { id: id(), type: 'quote', content: { text: 'PPD is treatable, and with the right support and intervention, most mothers can experience a full and joyous recovery.', author: 'Dr. Megor' } },
    { id: id(), type: 'author_profile', content: { name: 'Dr. Megor', bio: 'Founder of Omugwo Academy and Mental Health Advocate.', avatar: 'https://ui-avatars.com/api/?name=Dr+Megor&background=random' } }
  ],

  "optimal-birthing-positions": [
    { id: id(), type: 'reading_progress', content: {} },
    { id: id(), type: 'breadcrumb', content: { current: 'Birthing Positions' } },
    { id: id(), type: 'hero', content: { 
      variant: 'minimal', 
      title: 'Optimal Birthing Positions for the Second Stage', 
      backgroundImage: 'https://images.unsplash.com/photo-1519446419071-70f806950275?auto=format&fit=crop&q=80&w=1920',
      badgeText: 'PREGNANCY & BIRTH'
    }},
    { id: id(), type: 'paragraph', content: { text: "As expectant mothers approach the second stage of labor, understanding and exploring birthing positions become key factors in promoting both comfort and the efficiency of the pushing phase. This resource delves into the diverse range of positions designed to empower you." } },
    { id: id(), type: 'bento_grid', content: { 
      title: 'Diverse Range of Birthing Positions',
      items: [
        { title: 'Upright Positions', description: 'Standing, squatting, or using a birthing stool utilizes gravity for a more natural descent.' },
        { title: 'Hands and Knees', description: 'Relieving back pain and facilitating optimal fetal positioning for a wider pelvic outlet.' },
        { title: 'Side-Lying Positions', description: 'Offer comfort and relaxation while encouraging effective contractions.' },
        { title: 'Water Birth', description: 'Buoyancy can alleviate pressure on joints and promote a sense of weightlessness.' }
      ]
    }},
    { id: id(), type: 'tabs', content: { 
      title: 'Detailed Techniques',
      items: [
        { title: 'Squatting Techniques', content: 'Widens the pelvic opening and aligns the baby with the birth canal. Supported squatting provides added stability.' },
        { title: 'Supported Positions', content: 'Explore supported positions with the use of props or a birthing partner to focus on pushing with confidence.' }
      ]
    }},
    { id: id(), type: 'cta', content: { heading: 'Prioritize Your Well-being', buttonText: 'Find Your Birth Partner', buttonUrl: '#' } }
  ],

  "understanding-contractions": [
    { id: id(), type: 'reading_progress', content: {} },
    { id: id(), type: 'hero', content: { 
      variant: 'minimal', 
      title: 'Understanding Contractions: Early Labor', 
      backgroundImage: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=1920'
    }},
    { id: id(), type: 'paragraph', content: { text: "The countdown to your baby’s grand entrance has officially begun! Waiting for natural labor to kick in is the safest and healthiest option. But how do you know when it’s truly go time? The key lies in understanding your contractions." } },
    { id: id(), type: 'comparison', content: { 
      title: 'Braxton Hicks vs. The Real Deal',
      options: [
        { name: 'Braxton Hicks', features: ['Irregular timing', 'Painless and fade quickly', 'Occasional tightenings', 'Nature’s warmup'] },
        { name: 'Labor Contractions', features: ['Regular (every 5-10 mins)', 'Gradually stronger/more frequent', 'Lasting 30-60s', 'Impossible to sleep through'] }
      ]
    }},
    { id: id(), type: 'timeline', content: { 
      title: 'Signs Labor is Knocking',
      events: [
        { date: 'Bloody Show', title: 'Pinkish Mucus', description: 'A discharge with streaks of blood signaling the cervix is loosening.' },
        { date: 'Water Breaking', title: 'Amniotic Sac Rupture', description: 'A dramatic gush or a slow trickle of fluid.' },
        { date: 'Pelvic Pressure', title: 'Bowling Ball Sensation', description: 'A feeling of your baby pushing down heavily.' },
        { date: 'Nesting Frenzy', title: 'Organize Everything!', description: 'The sudden urge to clean and prepare your nest.' }
      ]
    }},
    { id: id(), type: 'pro_tip', content: { title: "Coping Strategies", content: "During the early stage, find comfort measures like breathing techniques, movement, and relaxation exercises." } },
    { id: id(), type: 'newsletter_signup', content: { heading: 'Get Real-Time Support', subheading: 'Join our community for expert guidance during labor.' } }
  ],

  "c-section-complications": [
    { id: id(), type: 'reading_progress', content: {} },
    { id: id(), type: 'hero', content: { 
      title: 'Caesarean Section Complications',
      backgroundImage: 'https://images.unsplash.com/photo-1538333921712-4f185858222e?auto=format&fit=crop&q=80&w=1920'
    }},
    { id: id(), type: 'paragraph', content: { text: "A Caesarean section is a major surgery and carries some risks. Although a C-section can be a safe and effective way to deliver a baby, it's important to understand the potential complications during the postpartum period." } },
    { id: id(), type: 'grid', content: { 
      title: 'Complications of the Surgery',
      items: [
        { title: 'Infection', description: 'The incision site can become infected, usually treated with antibiotics.' },
        { title: 'Haemorrhage', description: 'Excessive bleeding during or after surgery. Can be life-threatening.' },
        { title: 'Blood Clots', description: 'Can form in the legs or lungs after surgery.' },
        { title: 'Injury to Organs', description: 'Occasional injury to other organs, such as the bladder or bowel.' }
      ]
    }},
    { id: id(), type: 'accordion', content: { 
      title: 'Mother, Baby & Future Risks',
      items: [
        { title: 'Respiratory problems for baby', content: 'Babies born by C-section are more likely to have respiratory problems as they don’t push against the birth canal.' },
        { title: 'Placenta previa', content: 'Condition in which the placenta attaches to the wall of the uterus too close to the cervix.' },
        { title: 'Uterine rupture', content: 'Condition in which the uterus tears during labour or delivery in future pregnancies.' },
        { title: 'Long-term health problems', content: 'Increased risk of placenta previa and placental abruption in future pregnancies.' }
      ]
    }},
    { id: id(), type: 'pro_tip', content: { title: "Informed Decision", content: "It is important to talk to your healthcare provider about the risks and benefits of a C-section before you make a decision about your delivery." } },
    { id: id(), type: 'author_profile', content: { name: 'Dr. Megor', bio: 'Expert in Maternal Surgery and Postpartum Recovery.' } }
  ],

  "final-stage-of-labor": [
    { id: id(), type: 'reading_progress', content: {} },
    { id: id(), type: 'hero', content: { 
      title: 'Navigating the Final Stage of Labor',
      backgroundImage: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1920'
    }},
    { id: id(), type: 'paragraph', content: { text: "The third stage of labor involves the delivery of the placenta, the organ that has nourished your baby throughout pregnancy. While typically shorter, it plays a vital role in ensuring both your and your baby’s health and well-being." } },
    { id: id(), type: 'timeline', content: { 
      title: 'The Placenta’s Release',
      events: [
        { date: 'Separation', title: 'Constriction', description: 'Vessels constrict, causing the placenta to detach from the uterine wall.' },
        { date: 'Signs', title: 'Sudden Gush', description: 'A sudden gush of blood and uterine cramping indicate ready for delivery.' },
        { date: 'Delivery', title: '5-10 Minutes', description: 'Your care provider will gently guide the placenta out of the birth canal.' }
      ]
    }},
    { id: id(), type: 'checklist', content: { 
      title: 'Importance & Body Support',
      items: [
        { text: 'Prevents Hemorrhage (excessive bleeding)', checked: true },
        { text: 'Reduces Infection Risk (fragments retention)', checked: true },
        { text: 'Ensures Uterine Contractions', checked: true },
        { text: 'Massage and Warm Compresses help', checked: false }
      ]
    }},
    { id: id(), type: 'pro_tip', content: { title: "New Beginnings", content: "The third stage of labor marks the completion of the birthing process and the beginning of a new chapter as a parent." } }
  ],

  "pain-management": [
    { id: id(), type: 'reading_progress', content: {} },
    { id: id(), type: 'hero', content: { 
      title: 'Pain Management: The Pushing Phase', 
      backgroundImage: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=1920'
    }},
    { id: id(), type: 'paragraph', content: { text: "Understanding effective pain management techniques becomes essential for a more empowered and positive birthing experience. This resource explores natural techniques tailored to the pushing phase." } },
    { id: id(), type: 'bento_grid', content: { 
      title: 'The Pushing Phase Toolkit',
      items: [
        { title: 'Breathing Exercises', description: 'Controlled breathing helps manage pain, reduce tension, and enhance oxygen flow.' },
        { title: 'Visualization', description: 'Creating a calming mental space and envisioning positive outcomes.' },
        { title: 'Massage & Counterpressure', description: 'Applied by birthing partners to alleviate muscle tension and reduce pain.' },
        { title: 'Movement', description: 'Rocking, swaying, or changing positions to offer relief and promote descent.' }
      ]
    }},
    { id: id(), type: 'tabs', content: { 
      title: 'Holistic & Natural Relief',
      items: [
        { title: 'Hydrotherapy', content: 'Warm baths or showers to ease muscular tension and reduce the perception of pain.' },
        { title: 'Hypnobirthing', content: 'Self-hypnosis and relaxation techniques to shift focus.' },
        { title: 'Acupressure', content: 'Applying gentle pressure to specific areas to manage intensity of contractions.' }
      ]
    }}
  ],

  "fainting-fathers": [
    { id: id(), type: 'reading_progress', content: {} },
    { id: id(), type: 'hero', content: { 
      title: 'Fainting Fathers: A Hilarious Guide', 
      backgroundImage: 'https://images.unsplash.com/photo-1536640712247-3a1f66c4a3f6?auto=format&fit=crop&q=80&w=1920',
      badgeText: 'FAMILY & LIFESTYLE'
    }},
    { id: id(), type: 'quote', content: { text: "Honey, I'm pushing a watermelon, not a fainting goat!", author: 'Every Warrior Mom' } },
    { id: id(), type: 'paragraph', content: { text: "Childbirth – a symphony of emotions, and for some dads, a potential fainting ground. Dads, fainting in the delivery room isn’t a sign of weakness, it’s a badge of honor and a guaranteed source of family lore." } },
    { id: id(), type: 'grid', content: { 
      title: 'Drama Survival Tactics',
      items: [
        { title: 'Pre-game snacks', description: 'Avoid anything labeled “extra spicy” – you might need your stomach later.' },
        { title: 'Smelling salts', description: 'The absolute classic for a reason. Pack them!' },
        { title: 'Funny socks', description: 'Distraction is key! Maybe the baby arrives with a front-row view of them.' },
        { title: 'Laughter', description: 'The best medicine, especially in the face of a fainting dad.' }
      ]
    }},
    { id: id(), type: 'cta', content: { heading: 'Embrace the Journey', buttonText: 'Read More Dad Tips', buttonUrl: '#' } }
  ]
};

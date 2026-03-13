/**
 * Course 5: Mother's Healing Sanctuary - A Wellness Journey
 * A spa-like, meditative course focused on self-care and holistic recovery
 * Features: Guided meditations, yoga sequences, self-care rituals, healing practices
 */

import { InteractiveLesson } from '../scene-types';

export const mothersHealingSanctuaryCourse: InteractiveLesson = {
  id: 'course-mothers-healing-sanctuary',
  title: 'Mother\'s Healing Sanctuary: A Journey to Wholeness',
  description: 'Step into your personal sanctuary of healing. This meditative course guides you through holistic recovery practices, self-care rituals, and wellness techniques designed specifically for the postpartum journey.',
  theme: {
    primaryColor: '#7C3AED',
    secondaryColor: '#EC4899',
    backgroundColor: '#FAF5FF',
    fontFamily: 'Crimson Text',
  },
  settings: {
    showGlobalProgress: true,
    allowSceneNavigation: true,
    showSceneMenu: true,
    enableAudio: true,
    autoSave: true,
  },
  
  scenes: [
    // SCENE 1: Welcome to Your Sanctuary
    {
      id: 'scene-sanctuary-welcome',
      type: 'welcome',
      description: 'Enter your healing space',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1545205597-3d9d3c11f6e0?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(124, 58, 237, 0.75)',
      },
      sections: [
        {
          id: 'section-welcome-hero',
          layout: 'single',
          blocks: [
            {
              id: 'welcome-hero',
              type: 'hero',
              props: {
                image: 'https://images.unsplash.com/photo-1545205597-3d9d3c11f6e0?auto=format&fit=crop&q=80&w=1920',
                title: 'Welcome to Your Sanctuary',
                subtitle: 'Close your eyes. Take a deep breath. You have entered a sacred space dedicated solely to your healing. Here, you are not a mother, a partner, a worker. You are simply you—worthy of care, deserving of rest, entitled to healing.',
                alignment: 'center',
                overlayOpacity: 0.6,
                overlayColor: '#7C3AED',
                showBadge: true,
                badgeText: 'Your Healing Journey Begins',
                badgeIcon: 'heart',
              },
            },
          ],
        },
        {
          id: 'section-welcome-meditation',
          layout: 'single',
          blocks: [
            {
              id: 'welcome-meditation',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Sanctuary Opening Meditation',
                description: 'A 10-minute guided meditation to help you transition into your healing space',
                duration: '10:00',
                transcript: '[Transcript] Welcome to your sanctuary. Find a comfortable position. Close your eyes. Take a deep breath in through your nose... hold... and release slowly through your mouth. With each breath, you release the weight you\'ve been carrying...',
              },
            },
          ],
        },
        {
          id: 'section-welcome-intention',
          layout: 'single',
          blocks: [
            {
              id: 'welcome-intention',
              type: 'reflection',
              props: {
                prompt: 'Set your intention for this healing journey. What do you need most right now? What would healing look like for you? What are you ready to release?',
                placeholder: 'Write your healing intention...',
                backgroundColor: '#F3E8FF',
                textColor: '#581C87',
                required: true,
                minLength: 75,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Begin Healing',
        icon: 'heart',
      },
    },

    // SCENE 2: Physical Healing Sanctuary
    {
      id: 'scene-physical-healing',
      type: 'exploration',
      description: 'Nurture your recovering body',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #FAF5FF 0%, #F3E8FF 100%)',
      },
      sections: [
        {
          id: 'section-physical-hero',
          layout: 'single',
          blocks: [
            {
              id: 'physical-hero',
              type: 'hero',
              props: {
                title: 'Your Body\'s Temple',
                subtitle: 'Your body has performed a miracle. Now it asks for your patience, your gentleness, your care. Let us guide you through practices that honor your physical healing journey.',
                alignment: 'center',
                backgroundColor: '#FAF5FF',
                textColor: '#581C87',
              },
            },
          ],
        },
        {
          id: 'section-physical-body-map',
          layout: 'single',
          blocks: [
            {
              id: 'physical-body-map',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-pelvic',
                    x: 50,
                    y: 60,
                    label: 'Pelvic Floor',
                    content: '### The Foundation of Recovery\n\n**What Happened:**\nYour pelvic floor supported your baby for 9 months, then stretched to allow birth.\n\n**Healing Practices:**\n- **Kegels**: Gentle contractions (start week 1)\n- **Breath work**: Diaphragmatic breathing\n- **Rest**: Avoid heavy lifting\n- **Time**: 6+ months for full recovery\n\n**Warning Signs:**\n- Incontinence persisting beyond 6 weeks\n- Pain during intimacy\n- Feeling of heaviness\n\n**Seek:** Pelvic floor physical therapist',
                    icon: 'heart',
                    color: '#EC4899',
                  },
                  {
                    id: 'hotspot-core',
                    x: 50,
                    y: 45,
                    label: 'Core & Abdominals',
                    content: '### Rebuilding Your Center\n\n**What Happened:**\nMuscles stretched to accommodate baby. Possible diastasis recti (separation).\n\n**Healing Practices:**\n- **Gentle breathing**: Engage core on exhale\n- **Avoid**: Crunches, sit-ups, planks (for now!)\n- **Safe moves**: Cat-cow, gentle twists\n- **Check**: Diastasis at 6-week appointment\n\n**Timeline:**\n- Weeks 1-6: Rest and breathing only\n- Weeks 6-12: Gentle activation\n- Months 3-6: Progressive strengthening',
                    icon: 'sun',
                    color: '#7C3AED',
                  },
                  {
                    id: 'hotspot-breasts',
                    x: 50,
                    y: 30,
                    label: 'Breasts',
                    content: '### Nurturing the Nurturers\n\n**What\'s Happening:**\nProducing milk, adjusting to feeding demands.\n\n**Care Practices:**\n- **Support**: Well-fitting nursing bra\n- **Warmth**: Before feeds for comfort\n- **Cold**: After feeds for inflammation\n- **Massage**: Gentle to prevent clogs\n- **Air**: Let nipples dry naturally\n\n**Self-Care:**\n- Monthly self-exams\n- Report any lumps or changes\n- Stay hydrated for supply',
                    icon: 'droplet',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-hormones',
                    x: 60,
                    y: 20,
                    label: 'Hormonal Balance',
                    content: '### The Chemical Dance\n\n**What\'s Happening:**\nEstrogen and progesterone drop dramatically after birth. Prolactin and oxytocin rise for breastfeeding.\n\n**Effects:**\n- Mood fluctuations\n- Night sweats\n- Hair loss (months 3-6)\n- Skin changes\n\n**Support:**\n- Rest and sleep\n- Nutrient-dense foods\n- Stress reduction\n- Gentle exercise\n- Time (6+ months to balance)',
                    icon: 'zap',
                    color: '#10B981',
                  },
                ],
                showProgress: true,
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-physical-yoga',
          layout: 'two-column',
          blocks: [
            {
              id: 'physical-yoga-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Postpartum Gentle Yoga Flow',
                description: 'A 20-minute gentle yoga sequence designed for weeks 2-6 of recovery',
                thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
              },
            },
            {
              id: 'physical-yoga-text',
              type: 'text',
              props: {
                content: '## Safe Movement Practices\n\n### Weeks 1-2:\n- Diaphragmatic breathing\n- Pelvic tilts\n- Ankle circles\n- Gentle walking (5-10 min)\n\n### Weeks 3-6:\n- Cat-cow stretches\n- Gentle seated twists\n- Wall push-ups\n- Walking (15-20 min)\n\n### Weeks 6-12:\n- Modified yoga poses\n- Light resistance bands\n- Swimming (after bleeding stops)\n- Pelvic floor exercises\n\n### After 12 Weeks:\n- Progressive strengthening\n- Return to normal activities\n- Listen to your body always!',
                fontSize: 'base',
                textColor: '#581C87',
              },
            },
          ],
        },
        {
          id: 'section-physical-massage',
          layout: 'single',
          blocks: [
            {
              id: 'physical-massage-process',
              type: 'process',
              props: {
                title: 'Self-Massage Ritual',
                steps: [
                  {
                    id: 'step-prep',
                    title: 'Prepare Your Space',
                    description: 'Warm room, soft lighting, calming music. Warm oil in hands (coconut, almond, or sesame). Lay comfortably on your back with pillows for support.',
                    icon: '1',
                  },
                  {
                    id: 'step-feet',
                    title: 'Begin at Feet',
                    description: 'Start with feet—massage soles with thumbs in circular motions. Work up each leg with long strokes toward heart. This grounds and centers you.',
                    icon: '2',
                  },
                  {
                    id: 'step-belly',
                    title: 'Abdominal Care',
                    description: 'Around navel, clockwise circles (direction of digestion). Gentle, no pressure. Honor the space that held your baby. Visualize healing light.',
                    icon: '3',
                  },
                  {
                    id: 'step-heart',
                    title: 'Heart Center',
                    description: 'Hands on heart. Feel your heartbeat. Breathe into your hands. Offer gratitude to your body. "Thank you for this journey." Stay here as long as you need.',
                    icon: '4',
                  },
                  {
                    id: 'step-face',
                    title: 'Face & Head',
                    description: 'Massage temples, jaw (release tension), scalp. Let go of worries with each exhale. You are safe. You are healing. You are whole.',
                    icon: '5',
                  },
                ],
                layout: 'vertical',
                showProgress: true,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Emotional Healing',
        icon: 'heart',
      },
    },

    // SCENE 3: Emotional Healing Sanctuary
    {
      id: 'scene-emotional-healing',
      type: 'exploration',
      description: 'Heal your heart and mind',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(236, 72, 153, 0.75)',
      },
      sections: [
        {
          id: 'section-emotional-hero',
          layout: 'single',
          blocks: [
            {
              id: 'emotional-hero',
              type: 'hero',
              props: {
                title: 'Your Heart\'s Journey',
                subtitle: 'The emotional landscape of new motherhood is vast—joy and fear, love and loss, confidence and doubt. All are valid. All deserve space. Let us hold space for your heart.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-emotional-spectrum',
          layout: 'single',
          blocks: [
            {
              id: 'emotional-spectrum-tabs',
              type: 'tabs',
              props: {
                style: 'pills',
                position: 'top',
                tabs: [
                  {
                    id: 'tab-joy',
                    label: 'Joy & Gratitude',
                    icon: 'sun',
                    content: '### The Light\n\n**What You Feel:**\nOverwhelming love, gratitude, awe. Moments of pure bliss when you look at your baby.\n\n**How to Honor It:**\n- **Savor**: Pause in these moments\n- **Document**: Write them down\n- **Share**: Tell your partner\n- **Remember**: They sustain you through hard times\n\n**Practice:**\nEach night, write one moment of joy from the day. Build your light collection.',
                  },
                  {
                    id: 'tab-fear',
                    label: 'Fear & Anxiety',
                    icon: 'alert-triangle',
                    content: '### The Shadow\n\n**What You Feel:**\n"What if something happens to my baby?" "Am I doing this right?" Racing thoughts, checking baby constantly.\n\n**Normal vs. Concern:**\n- **Normal**: Occasional worries, manageable\n- **Concern**: Constant, interfering with daily life\n\n**Management:**\n- Talk about fears (don\'t hold them in)\n- Limit internet searching\n- Trust your instincts\n- Seek support if overwhelming\n\n**Practice:**\nWrite your fears on paper, then tear them up. "I release this fear. I trust myself."',
                  },
                  {
                    id: 'tab-grief',
                    label: 'Grief & Loss',
                    icon: 'moon',
                    content: '### The Empty Spaces\n\n**What You Feel:**\nGrief for your old life, your freedom, your body, your identity. Even when you wanted this baby, loss is real.\n\n**It\'s Okay to Grieve:**\n- Your old self is gone\n- A new self is emerging\n- Both can be true\n- Grief doesn\'t mean you don\'t love your baby\n\n**Healing:**\n- Name your losses\n- Allow yourself to mourn\n- Create rituals of letting go\n- Talk to someone who understands\n\n**Practice:**\nWrite a letter to your pre-baby self. Say goodbye. Thank her. Release her with love.',
                  },
                  {
                    id: 'tab-anger',
                    label: 'Anger & Frustration',
                    icon: 'flame',
                    content: '### The Fire\n\n**What You Feel:**\nAnger at partner, baby, yourself, the world. "Why is this so hard?" "Why doesn\'t anyone help?"\n\n**It\'s Valid:**\n- Sleep deprivation amplifies everything\n- Your needs matter too\n- Anger is information, not failure\n\n**Healthy Expression:**\n- Name it: "I am angry because..."\n- Move it: Exercise, scream into pillow\n- Communicate: Tell partner what you need\n- Forgive: Yourself for not being perfect\n\n**Practice:**\nWhen angry, place hand on heart. "I am angry and that\'s okay. I am still a good mother."',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-emotional-meditation',
          layout: 'single',
          blocks: [
            {
              id: 'emotional-meditation',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Emotional Release Meditation',
                description: 'A 15-minute guided practice to acknowledge, feel, and release emotions',
                duration: '15:00',
                transcript: '[Transcript] Find a comfortable position. Close your eyes. Place one hand on your heart, one on your belly. Feel the connection between your heart and your center. Today, we make space for all of you...',
              },
            },
          ],
        },
        {
          id: 'section-emotional-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'emotional-reflection',
              type: 'reflection',
              props: {
                prompt: 'What emotions have you experienced this week? Which ones have you allowed yourself to feel? Which ones have you pushed away? What would it look like to hold space for all of your emotions?',
                placeholder: 'Reflect on your emotional journey...',
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                textColor: '#FFFFFF',
                required: true,
                minLength: 100,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Mental Wellness',
        icon: 'heart',
      },
    },

    // SCENE 4: Mental Wellness Sanctuary
    {
      id: 'scene-mental-wellness',
      type: 'concept',
      description: 'Calm your mind and restore clarity',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #F3E8FF 0%, #FCE7F3 100%)',
      },
      sections: [
        {
          id: 'section-mental-hero',
          layout: 'single',
          blocks: [
            {
              id: 'mental-hero',
              type: 'hero',
              props: {
                title: 'Your Mind\'s Garden',
                subtitle: 'The postpartum mind is a garden of thoughts—some beautiful, some invasive, some overwhelming. Let us teach you how to tend this garden with gentleness and wisdom.',
                alignment: 'center',
                backgroundColor: '#F3E8FF',
                textColor: '#581C87',
              },
            },
          ],
        },
        {
          id: 'section-mental-overwhelm',
          layout: 'single',
          blocks: [
            {
              id: 'mental-overwhelm-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-racing',
                    frontContent: 'Racing Thoughts',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### When Your Mind Won\'t Stop\n\n**What It Feels Like:**\n- Constant mental chatter\n- Can\'t fall asleep\n- Worry loops\n- Mental exhaustion\n\n**Calming Practices:**\n- **Brain dump**: Write everything down\n- **5-4-3-2-1**: Name 5 things you see, 4 hear, 3 feel, 2 smell, 1 taste\n- **Box breathing**: 4 in, 4 hold, 4 out, 4 hold\n- **Grounding**: Feel feet on floor',
                    color: '#7C3AED',
                  },
                  {
                    id: 'card-fog',
                    frontContent: 'Mom Brain Fog',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### The Haze of New Motherhood\n\n**What It Is:**\n- Forgetfulness\n- Difficulty concentrating\n- Feeling "out of it"\n\n**Why It Happens:**\n- Sleep deprivation\n- Hormonal changes\n- Brain rewiring (yes, really!)\n- Information overload\n\n**Compassionate Approach:**\n- Accept it (it\'s temporary!)\n- Use lists and reminders\n- Reduce demands\n- Sleep when possible\n- It improves by 6-12 months',
                    color: '#EC4899',
                  },
                  {
                    id: 'card-intrusive',
                    frontContent: 'Intrusive Thoughts',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### When Scary Thoughts Come\n\n**What They Are:**\nUnexpected, disturbing thoughts about harm coming to baby. Very common (up to 90% of new moms!)\n\n**Normal vs. Concern:**\n- **Normal**: Thought comes, you recognize it as unwanted, you move on\n- **Concern**: You feel compelled to act, you can\'t dismiss them, they cause severe distress\n\n**What to Do:**\n- Don\'t fight them (makes them stronger)\n- Say "This is just a thought"\n- Tell someone you trust\n- Seek help if they\'re distressing',
                    color: '#F59E0B',
                  },
                  {
                    id: 'card-identity',
                    frontContent: 'Identity Crisis',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Who Am I Now?\n\n**The Question:**\n"I used to be... now I\'m just a mom."\n\n**The Truth:**\nYou\'re not "just" anything. You\'re becoming.\n\n**Integration Practices:**\n- Keep one hobby (even 10 min/week)\n- Maintain friendships (text counts!)\n- Remember your past self with love\n- Meet your new self with curiosity\n- You are still you, plus more',
                    color: '#10B981',
                  },
                ],
                layout: 'grid',
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-mental-tools',
          layout: 'two-column',
          blocks: [
            {
              id: 'mental-tools-text',
              type: 'text',
              props: {
                content: '## Mind-Calming Toolkit\n\n### Daily Practices:\n\n**Morning:**\n- 5 minutes of silence before baby wakes\n- Set one intention for the day\n- Gratitude: Name 3 things\n\n**Throughout Day:**\n- Micro-meditations (1 min each)\n- Deep breaths at transitions\n- Mindful moments while feeding\n\n**Evening:**\n- Brain dump before bed\n- Release the day\'s worries\n- Self-compassion statement\n\n**Weekly:**\n- One hour of "you" time\n- Journaling session\n- Connection with a friend',
                fontSize: 'base',
                textColor: '#581C87',
              },
            },
            {
              id: 'mental-tools-audio',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Mind-Clearing Meditation',
                description: 'A 12-minute guided meditation to clear mental clutter and restore calm',
                duration: '12:00',
                transcript: '[Transcript] Find a comfortable position. Imagine your mind as a sky—vast, open, peaceful. Thoughts are just clouds passing through. You are the sky, not the clouds...',
              },
            },
          ],
        },
        {
          id: 'section-mental-warning',
          layout: 'single',
          blocks: [
            {
              id: 'mental-warning-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'warning-ppd',
                    title: '⚠️ Postpartum Depression Signs',
                    content: '**Seek Help If You Experience:**\n- Persistent sadness (beyond 2 weeks)\n- Hopelessness or worthlessness\n- Unable to bond with baby\n- Thoughts of harming yourself\n- Unable to care for yourself or baby\n\n**This is NOT your fault.** It\'s a medical condition that needs treatment. Call your doctor or the Postpartum Support International helpline: 1-800-944-4773',
                  },
                  {
                    id: 'warning-ppa',
                    title: '⚠️ Postpartum Anxiety Signs',
                    content: '**Seek Help If You Experience:**\n- Constant, unmanageable worry\n- Panic attacks\n- Intrusive thoughts that won\'t stop\n- Unable to sleep even when baby sleeps\n- Physical symptoms (racing heart, dizziness)\n\n**Treatment is available and effective.** You don\'t have to suffer through this alone.',
                  },
                  {
                    id: 'warning-ppo',
                    title: '⚠️ Postpartum OCD Signs',
                    content: '**Seek Help If You Experience:**\n- Intrusive thoughts that feel real or like commands\n- Compulsive behaviors to prevent harm\n- Extreme distress about baby\'s safety\n- Avoiding baby due to fear of harm\n\n**This is treatable.** With proper support, you can enjoy motherhood free from this burden.',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Self-Care Rituals',
        icon: 'heart',
      },
    },

    // SCENE 5: Self-Care Rituals
    {
      id: 'scene-self-care-rituals',
      type: 'exploration',
      description: 'Create sustainable self-care practices',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1545205597-3d9d3c11f6e0?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(124, 58, 237, 0.8)',
      },
      sections: [
        {
          id: 'section-rituals-hero',
          layout: 'single',
          blocks: [
            {
              id: 'rituals-hero',
              type: 'hero',
              props: {
                title: 'Rituals of Self-Love',
                subtitle: 'Self-care isn\'t selfish—it\'s survival. In the chaos of new motherhood, small rituals become anchors. Let us help you create sustainable practices that fill your cup.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-rituals-morning',
          layout: 'single',
          blocks: [
            {
              id: 'rituals-morning-process',
              type: 'process',
              props: {
                title: 'Morning Self-Care Ritual (10 Minutes)',
                steps: [
                  {
                    id: 'step-wake',
                    title: 'Before Getting Up (2 min)',
                    description: 'Before jumping into mom mode: Take 3 deep breaths. Set an intention for the day. Place hand on heart and say "I am enough."',
                    icon: 'sunrise',
                  },
                  {
                    id: 'step-hydrate',
                    title: 'Hydrate First (2 min)',
                    description: 'Before coffee, before anything: Drink a full glass of water. Your body worked hard overnight making milk. Honor it with hydration.',
                    icon: 'droplet',
                  },
                  {
                    id: 'step-stretch',
                    title: 'Gentle Movement (3 min)',
                    description: 'While water boils or baby settles: 5 gentle stretches. Neck rolls, shoulder shrugs, side bends. Wake up your body with kindness.',
                    icon: 'activity',
                  },
                  {
                    id: 'step-face',
                    title: 'Face Care (3 min)',
                    description: 'Even if it\'s all you do: Wash face, apply moisturizer, look in mirror and say "Good morning, mama. You\'re doing great."',
                    icon: 'heart',
                  },
                ],
                layout: 'horizontal',
                showProgress: true,
              },
            },
          ],
        },
        {
          id: 'section-rituals-feeding',
          layout: 'single',
          blocks: [
            {
              id: 'rituals-feeding-text',
              type: 'text',
              props: {
                content: '## Feeding Time = Your Time\n\nEvery feeding session is an opportunity for self-care. Create a **feeding sanctuary:**\n\n### Your Station Should Have:\n- ✅ Water bottle (always full)\n- ✅ Healthy snacks (nuts, dried fruit)\n- ✅ Phone + charger\n- ✅ Nursing pillow\n- ✅ Soft blanket\n- ✅ Book or Kindle\n- ✅ Notebook for thoughts\n\n### During Feeds:\n- **Hydrate**: Drink water every time\n- **Nourish**: Have a snack\n- **Connect**: Skin-to-skin, eye contact\n- **OR Disconnect**: Read, scroll, zone out (all valid!)\n- **Breathe**: Use the time for deep breaths\n\n### Affirmation:\n"This feeding time is sacred. I am nourishing my baby and myself."',
                fontSize: 'lg',
                textColor: '#FFFFFF',
              },
            },
          ],
        },
        {
          id: 'section-rituals-evening',
          layout: 'two-column',
          blocks: [
            {
              id: 'rituals-evening-text',
              type: 'text',
              props: {
                content: '## Evening Wind-Down Ritual\n\n### When Baby Goes Down:\n\n**Option 1: Rest**\n- Lie down immediately\n- Even 20 minutes helps\n- No phone, no chores\n- Just rest\n\n**Option 2: Ritual**\n- Warm bath or shower\n- Light a candle\n- Gentle music\n- Journal or read\n- Tea or warm milk\n\n**Option 3: Connect**\n- Talk to partner\n- Call a friend\n- Join online mom group\n- Share your day\n\n**Choose what you need most tonight.**',
                fontSize: 'base',
                textColor: '#FFFFFF',
              },
            },
            {
              id: 'rituals-evening-audio',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Evening Relaxation Guide',
                description: 'A 10-minute guided practice to transition from day to night',
                duration: '10:00',
                transcript: '[Transcript] The day is ending. You made it through another day of motherhood. Let\'s release what was and prepare for what will be...',
              },
            },
          ],
        },
        {
          id: 'section-rituals-weekly',
          layout: 'single',
          blocks: [
            {
              id: 'rituals-weekly-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'weekly-hour',
                    title: '📅 Your Weekly Hour',
                    content: '**Claim one hour per week that is JUST for you.**\n\n- Partner takes baby out\n- No household tasks\n- Do something that fills your cup\n- Ideas: Bath, nap, walk, read, craft, coffee with friend\n\n**This is not negotiable.** You cannot pour from an empty cup.',
                  },
                  {
                    id: 'weekly-pamper',
                    title: '💆 Weekly Pamper Session',
                    content: '**Once a week, do something special:**\n\n- Face mask while baby naps\n- At-home manicure\n- Long shower with music\n- Self-massage with oil\n- Meditation session\n\n**Even 20 minutes counts.** Mark it on the calendar. Protect it fiercely.',
                  },
                  {
                    id: 'weekly-connection',
                    title: '👥 Weekly Connection',
                    content: '**Stay connected to who you were before baby:**\n\n- Text a friend (not about baby!)\n- Read a book (not about parenting!)\n- Watch a show (that you like!)\n- Do a hobby (even for 15 minutes!)\n\n**You are still a whole person.** Nurture all parts of yourself.',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Complete Your Journey',
        icon: 'award',
      },
    },

    // SCENE 6: Sanctuary Completion
    {
      id: 'scene-sanctuary-completion',
      type: 'summary',
      description: 'Carry your sanctuary with you',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)',
      },
      sections: [
        {
          id: 'section-completion-hero',
          layout: 'single',
          blocks: [
            {
              id: 'completion-hero',
              type: 'hero',
              props: {
                title: 'Your Sanctuary Awaits, Always 🙏',
                subtitle: 'You have completed this course, but your sanctuary is always here. These practices, these moments of peace, these acts of self-love—they are yours to return to whenever you need them.',
                alignment: 'center',
                showConfetti: true,
              },
            },
          ],
        },
        {
          id: 'section-completion-summary',
          layout: 'single',
          blocks: [
            {
              id: 'completion-summary',
              type: 'text',
              props: {
                content: '## Your Healing Toolkit\n\n### 🌸 Physical Healing\nYou\'ve learned to honor your body\'s recovery with gentle movement, self-massage, and patient healing.\n\n### 💗 Emotional Healing\nYou\'ve made space for all emotions, learned to hold them with compassion, and found practices for release.\n\n### 🧠 Mental Wellness\nYou\'ve discovered tools for calming your mind, managing overwhelm, and knowing when to seek help.\n\n### ✨ Self-Care Rituals\nYou\'ve created sustainable practices that fill your cup, from morning rituals to weekly self-care.\n\n---\n\n**Remember:** You cannot pour from an empty cup. Your healing is not selfish—it\'s essential. When you care for yourself, you care for your baby.',
                fontSize: 'lg',
                textColor: '#FFFFFF',
              },
            },
          ],
        },
        {
          id: 'section-completion-final-meditation',
          layout: 'single',
          blocks: [
            {
              id: 'completion-final-meditation',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Closing Sanctuary Meditation',
                description: 'A final 15-minute meditation to seal your healing journey',
                duration: '15:00',
                transcript: '[Transcript] We\'ve journeyed together through your sanctuary. Now, let\'s seal this practice. Find a comfortable position. Close your eyes. Take a deep breath...',
              },
            },
          ],
        },
        {
          id: 'section-completion-resources',
          layout: 'two-column',
          blocks: [
            {
              id: 'completion-resources',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'resource-meditations',
                    title: '🧘 Download: Guided Meditations',
                    content: '10 guided meditations for postpartum healing: morning, feeding time, evening, anxiety, and more.',
                  },
                  {
                    id: 'resource-yoga',
                    title: '🧘‍♀️ Postpartum Yoga Guide',
                    content: 'Week-by-week yoga sequences for safe recovery from birth to 6 months.',
                  },
                  {
                    id: 'resource-journal',
                    title: '📓 Healing Journal Prompts',
                    content: '50 journal prompts for emotional processing and self-discovery in the postpartum period.',
                  },
                ],
              },
            },
            {
              id: 'completion-next',
              type: 'text',
              props: {
                content: '## Continue Your Journey\n\n**Recommended Next:**\n\n1. **Mental Wellness Journey**\n   Deep dive into emotional health\n\n2. **Postpartum Nutrition Guide**\n   Nourish your healing body\n\n3. **Partner Support System**\n   Build your village together',
                fontSize: 'base',
                textColor: '#FFFFFF',
              },
            },
          ],
        },
      ],
    },
  ],
  
  completionRules: {
    requiredScenes: ['scene-sanctuary-welcome', 'scene-physical-healing', 'scene-emotional-healing', 'scene-mental-wellness'],
    minimumProgress: 80,
    requireAllReflections: true,
    certificate: {
      title: 'Healing Sanctuary Graduate',
      description: 'Completed holistic postpartum healing journey through physical, emotional, and mental wellness practices.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'beginner',
    duration: '50-60 minutes',
    category: 'self-care',
    tags: ['wellness', 'self-care', 'meditation', 'healing', 'mental-health', 'holistic'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default mothersHealingSanctuaryCourse;

/**
 * Course 2: The 40-Day Recovery - A Cultural Wisdom Journey
 * An immersive exploration of traditional postpartum recovery practices from around the world
 * Features: Cultural storytelling, healing rituals, nutrition guides, community support
 */

import { InteractiveLesson } from '../scene-types';

export const fortyDayRecoveryCourse: InteractiveLesson = {
  id: 'course-forty-day-recovery',
  title: 'The Sacred 40 Days: Ancient Wisdom for Modern Recovery',
  description: 'Journey through time and cultures to discover the profound wisdom of the 40-day postpartum recovery period. Learn traditional practices that have nurtured mothers for generations.',
  theme: {
    primaryColor: '#B45309',
    secondaryColor: '#DC2626',
    backgroundColor: '#FEF3C7',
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
    // SCENE 1: The Sacred Tradition - Introduction
    {
      id: 'scene-sacred-intro',
      type: 'welcome',
      description: 'Discover the universal wisdom of the 40-day recovery',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1506905925346-21b8543c6528?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(180, 83, 9, 0.75)',
      },
      sections: [
        {
          id: 'section-intro-hero',
          layout: 'full',
          blocks: [
            {
              id: 'intro-hero',
              type: 'hero',
              props: {
                image: 'https://images.unsplash.com/photo-1506905925346-21b8543c6528?auto=format&fit=crop&q=80&w=1920',
                title: 'The Sacred 40 Days',
                subtitle: 'Across cultures and centuries, wise women have known: the first 40 days after birth are not just recovery—they are transformation. A time when mother and baby are one, when the body rebuilds itself, when community wraps around the new family like a warm embrace.',
                alignment: 'center',
                overlayOpacity: 0.7,
                overlayColor: '#B45309',
                showBadge: true,
                badgeText: 'Ancient Wisdom, Modern Application',
                badgeIcon: 'sun',
              },
            },
          ],
        },
        {
          id: 'section-intro-cultures',
          layout: 'full',
          blocks: [
            {
              id: 'culture-map',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1524661135-423995f22a90?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-nigeria',
                    x: 45,
                    y: 55,
                    label: 'Nigeria - Omugwo',
                    content: '### Omugwo: The Grandmother\'s Care\n\nIn Igbo tradition, the new mother\'s own mother or mother-in-law comes to stay for 40 days (omugwo). She:\n\n- Prepares special healing soups\n- Performs daily abdominal massages\n- Teaches baby care traditions\n- Takes over household duties\n\n**The Wisdom**: "A mother who is well-cared-for becomes a mother who can care well."',
                    icon: 'heart',
                    color: '#DC2626',
                  },
                  {
                    id: 'hotspot-india',
                    x: 70,
                    y: 40,
                    label: 'India - Jaapa',
                    content: '### Jaapa: The Sacred Rest\n\nIn Indian tradition, the 40-day period (jaapa) includes:\n\n- **Diet**: Warm, easily digestible foods\n- **Massage**: Daily oil massages for mother and baby\n- **Binding**: Abdominal wrapping for support\n- **Rest**: Complete freedom from household duties\n\n**The Wisdom**: "The body that creates life needs time to recreate itself."',
                    icon: 'sun',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-mexico',
                    x: 15,
                    y: 45,
                    label: 'Mexico - La Cuarentena',
                    content: '### La Cuarentena: The Quarantine\n\nLatin American tradition honors the 40 days with:\n\n- **Diet**: Chicken soup, atolillo drinks\n- **Care**: Daily baths with healing herbs\n- **Support**: Family takes over all responsibilities\n- **Binding**: Faja (abdominal wrap) for recovery\n\n**The Wisdom**: "Cuarentena is not isolation—it\'s sacred protection."',
                    icon: 'moon',
                    color: '#10B981',
                  },
                  {
                    id: 'hotspot-china',
                    x: 78,
                    y: 35,
                    label: 'China - Zuo Yue Zi',
                    content: '### Zuo Yue Zi: Sitting the Month\n\nChinese tradition of "sitting the month" (30-40 days):\n\n- **Warmth**: Avoid cold foods and drafts\n- **Diet**: Ginger, red dates, sesame oil chicken\n- **Rest**: Stay indoors, minimal activity\n- **Care**: Daily herbal baths\n\n**The Wisdom**: "Cold enters the open body after birth—warmth seals and heals."',
                    icon: 'flame',
                    color: '#EF4444',
                  },
                  {
                    id: 'hotspot-morocco',
                    x: 48,
                    y: 38,
                    label: 'Morocco - Blasa',
                    content: '### Blasa: The Traditional Hammam\n\nMoroccan tradition centers on:\n\n- **Hammam**: Traditional steam baths\n- **Massage**: Postpartum bodywork\n- **Diet**: Rich soups with herbs\n- **Community**: Women\'s support circles\n\n**The Wisdom**: "Steam opens, massage releases, community heals."',
                    icon: 'droplet',
                    color: '#8B5CF6',
                  },
                ],
                showProgress: true,
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-intro-reflection',
          layout: 'full',
          blocks: [
            {
              id: 'intro-reflection',
              type: 'reflection',
              props: {
                prompt: 'What traditions does your family or culture practice during the postpartum period? How might you incorporate some of these ancient wisdoms into your modern recovery?',
                placeholder: 'Share your cultural background and what resonates with you...',
                backgroundColor: '#FEF3C7',
                textColor: '#78350F',
                required: true,
                minLength: 75,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Begin Your 40-Day Journey',
        icon: 'sunrise',
      },
    },

    // SCENE 2: Week 1-2: The Foundation
    {
      id: 'scene-week-one-two',
      type: 'exploration',
      description: 'Establish your recovery foundation with traditional practices',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 100%)',
      },
      sections: [
        {
          id: 'section-week1-hero',
          layout: 'full',
          blocks: [
            {
              id: 'week1-hero',
              type: 'hero',
              props: {
                title: 'Days 1-14: The Foundation',
                subtitle: 'The first two weeks are about surrender. Your body has just completed the most intense work of your life. Now is the time to receive, rest, and let healing begin.',
                alignment: 'left',
                backgroundColor: '#FEF3C7',
                textColor: '#78350F',
              },
            },
          ],
        },
        {
          id: 'section-week1-practices',
          layout: 'full',
          blocks: [
            {
              id: 'week1-tabs',
              type: 'tabs',
              props: {
                style: 'underline',
                position: 'left',
                tabs: [
                  {
                    id: 'tab-rest',
                    label: 'The Art of Rest',
                    icon: 'moon',
                    content: '### Rest Is Not Laziness—It\'s Medicine\n\n**Traditional Wisdom:**\nIn many cultures, new mothers are forbidden from household work for 40 days. This isn\'t pampering—it\'s prescription.\n\n**Modern Science Agrees:**\n- Uterus needs 6 weeks to return to size\n- Hormones need time to stabilize\n- Sleep deprivation affects milk supply\n- Mental health depends on rest\n\n**Your Practice:**\n✅ Accept all offers of help\n✅ Sleep when baby sleeps (no exceptions)\n✅ Limit visitors to 30-minute sessions\n✅ Stay horizontal as much as possible\n\n**Affirmation:** "My only job is to feed my baby and feed myself."',
                  },
                  {
                    id: 'tab-binding',
                    label: 'Abdominal Binding',
                    icon: 'shield',
                    content: '### The Ancient Practice of Belly Binding\n\n**What Is It?**\nWrapping the abdomen with cloth to:\n- Support healing muscles\n- Encourage uterus contraction\n- Provide physical comfort\n- Reduce diastasis recti\n\n**How To Practice:**\n\n**Materials:**\n- Long strip of cotton cloth (6-8 meters)\n- Or modern belly wrap/binder\n\n**Method:**\n1. Lie on your back\n2. Place cloth below belly button\n3. Wrap firmly but not tightly\n4. Wrap upward toward ribs\n5. Secure with pins or velcro\n\n**Duration:** 10-12 hours daily for 40 days\n\n**Caution:** Not too tight—you should breathe easily.',
                  },
                  {
                    id: 'tab-massage',
                    label: 'Healing Massage',
                    icon: 'hand',
                    content: '### The Power of Touch\n\n**Abdominal Massage:**\n- Stimulates uterus contraction\n- Reduces bloating\n- Relieves gas\n- Supports organ repositioning\n\n**Technique:**\n1. Warm oil in hands (sesame or coconut)\n2. Start below belly button\n3. Massage in clockwise circles\n4. Move slowly, with intention\n5. 10-15 minutes, 2x daily\n\n**Full Body Massage:**\nMany traditions include daily oil massage for the mother:\n- Relieves tension\n- Improves sleep\n- Prevents postpartum depression\n- Enhances bonding\n\n**Partner Involvement:**\nTeach your partner these techniques—they become active participants in your healing.',
                  },
                  {
                    id: 'tab-herbs',
                    label: 'Healing Herbs',
                    icon: 'leaf',
                    content: '### Nature\'s Medicine Cabinet\n\n**For Healing:**\n\n**Red Raspberry Leaf**\n- Tones uterus\n- Reduces bleeding\n- Rich in nutrients\n\n**Nettle Leaf**\n- Rebuilds blood\n- Increases milk supply\n- High in iron\n\n**Ginger**\n- Warms the body\n- Aids digestion\n- Reduces inflammation\n\n**For Bathing:**\n\n**Chamomile**\n- Soothes perineal area\n- Promotes relaxation\n\n**Lavender**\n- Antiseptic properties\n- Calming scent\n\n**Calendula**\n- Heals tissues\n- Reduces swelling\n\n**Preparation:**\nSteep 1 cup dried herbs in 4 cups boiling water. Add to bath or use as sitz bath.',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-week1-nutrition',
          layout: 'full',
          blocks: [
            {
              id: 'week1-nutrition',
              type: 'process',
              props: {
                title: 'Week 1-2 Nutrition: Building Your Foundation',
                steps: [
                  {
                    id: 'step-hydration',
                    title: 'Hydration First',
                    description: 'Drink 3-4 liters of warm fluids daily. Include: warm water with lemon, red date tea, bone broth, nursing tea. Avoid cold drinks.',
                    icon: 'droplet',
                  },
                  {
                    id: 'step-soups',
                    title: 'Healing Soups',
                    description: 'Consume warm, nutrient-dense soups 3x daily. Include: chicken soup with ginger, fish soup with papaya, bone broth with vegetables.',
                    icon: 'soup',
                  },
                  {
                    id: 'step-protein',
                    title: 'Quality Protein',
                    description: 'Eat easily digestible proteins: soft-cooked eggs, steamed fish, shredded chicken, bone marrow. Avoid heavy meats.',
                    icon: 'egg',
                  },
                  {
                    id: 'step-warming',
                    title: 'Warming Foods',
                    description: 'Focus on warm, cooked foods. Include ginger, turmeric, black pepper. Avoid raw foods, cold foods, and cooling foods like cucumber.',
                    icon: 'flame',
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
        label: 'Continue to Week 3-4',
        icon: 'arrow-right',
      },
    },

    // SCENE 3: Week 3-4: Building Strength
    {
      id: 'scene-week-three-four',
      type: 'exploration',
      description: 'Gradually rebuild your strength while honoring recovery',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(251, 191, 36, 0.85)',
      },
      sections: [
        {
          id: 'section-week3-hero',
          layout: 'full',
          blocks: [
            {
              id: 'week3-hero',
              type: 'hero',
              props: {
                title: 'Days 15-28: Building Strength',
                subtitle: 'The bleeding has slowed. The shock has faded. Now begins the gradual return to yourself—not the old you, but the new you. Stronger, wiser, transformed.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-week3-movement',
          layout: 'two-column',
          blocks: [
            {
              id: 'week3-movement-text',
              type: 'text',
              props: {
                content: '## Gentle Movement Returns\n\nBy week 3, your body signals readiness for gentle activity. Listen carefully—this is not "bounce back," this is "build forward."\n\n### Safe Activities:\n- **Walking**: 10-15 minutes, slow pace\n- **Stretching**: Gentle neck, shoulder, ankle circles\n- **Breathing**: Diaphragmatic breathing\n- **Pelvic Floor**: Gentle contractions\n\n### Still Avoid:\n- Heavy lifting (anything heavier than baby)\n- Strenuous exercise\n- Deep squats or lunges\n- High-impact movements',
                fontSize: 'lg',
                textColor: '#78350F',
              },
            },
            {
              id: 'week3-movement-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Gentle Postpartum Movement',
                description: 'A 15-minute guided session of safe, restorative movements for weeks 3-4',
                thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
              },
            },
          ],
        },
        {
          id: 'section-week3-nutrition',
          layout: 'full',
          blocks: [
            {
              id: 'week3-nutrition-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'nutrient-milk',
                    title: '🥛 Foods to Boost Milk Supply',
                    content: '**Galactagogues:**\n\n- **Oats**: Oatmeal, oat cookies, oat milk\n- **Fenugreek**: Tea, seeds, or supplements\n- **Brewer\'s Yeast**: In smoothies or baked goods\n- **Fennel**: Seeds, tea, or vegetables\n- **Moringa**: Leaves in soups or tea\n- **Papaya**: Especially green papaya in soups\n\n**Recipe:** Lactation Smoothie\n- 1 cup oat milk\n- 2 tbsp ground flaxseed\n- 2 tbsp brewer\'s yeast\n- 1 banana\n- 1 tbsp almond butter\n- Blend and enjoy warm',
                  },
                  {
                    id: 'nutrient-healing',
                    title: '🩹 Foods for Continued Healing',
                    content: '**Tissue Repair:**\n- Bone broth (collagen)\n- Eggs (protein, choline)\n- Leafy greens (vitamin K, iron)\n- Berries (antioxidants)\n- Salmon (omega-3s)\n\n**Energy Restoration:**\n- Complex carbs (sweet potato, quinoa)\n- Nuts and seeds\n- Dried fruits (dates, figs)\n- Whole grains\n\n**Avoid:**\n- Processed foods\n- Excess caffeine\n- Alcohol\n- Highly spicy foods (if breastfeeding)',
                  },
                  {
                    id: 'nutrient-meal',
                    title: '🍲 Sample Day of Eating',
                    content: '**Morning:**\n- Warm lemon water\n- Oatmeal with dates and almond butter\n- Nursing tea\n\n**Mid-Morning:**\n- Bone broth\n- Handful of nuts\n\n**Lunch:**\n- Chicken soup with ginger and vegetables\n- Brown rice\n- Steamed leafy greens\n\n**Afternoon:**\n- Lactation smoothie\n- Dried fruits\n\n**Dinner:**\n- Steamed fish with turmeric\n- Sweet potato\n- Miso soup\n\n**Evening:**\n- Warm milk with turmeric\n- Nursing tea',
                  },
                ],
              },
            },
          ],
        },
        {
          id: 'section-week3-emotional',
          layout: 'full',
          blocks: [
            {
              id: 'week3-emotional',
              type: 'reflection',
              props: {
                prompt: 'By week 3-4, many mothers experience a shift in emotions. The initial adrenaline has faded, and the reality of your new life sets in. How are you feeling emotionally? What support do you need?',
                placeholder: 'Reflect on your emotional journey...',
                required: true,
                minLength: 100,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Week 5-6',
        icon: 'arrow-right',
      },
    },

    // SCENE 4: Week 5-6: The Emergence
    {
      id: 'scene-week-five-six',
      type: 'exploration',
      description: 'Prepare for the transition back to the world',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #FDE68A 0%, #FBBF24 100%)',
      },
      sections: [
        {
          id: 'section-week5-hero',
          layout: 'full',
          blocks: [
            {
              id: 'week5-hero',
              type: 'hero',
              props: {
                title: 'Days 29-40: The Emergence',
                subtitle: 'The final stretch of your sacred recovery. Like a butterfly emerging from its cocoon, you prepare to re-enter the world—transformed, strengthened, ready.',
                alignment: 'center',
                backgroundColor: '#FDE68A',
                textColor: '#78350F',
              },
            },
          ],
        },
        {
          id: 'section-week5-transition',
          layout: 'full',
          blocks: [
            {
              id: 'week5-transition-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-activity',
                    frontContent: 'Increasing Activity',
                    frontImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Gradual Return\n\n**Safe to Add:**\n- 20-30 minute walks\n- Light yoga (avoid core work)\n- Swimming (after bleeding stops)\n- Gentle stretching routines\n\n**Listen to Your Body:**\n- Stop if bleeding increases\n- Rest when tired\n- No pain should occur\n- Build slowly over weeks',
                    color: '#F59E0B',
                  },
                  {
                    id: 'card-social',
                    frontContent: 'Social Re-entry',
                    frontImage: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Reconnecting with Community\n\n**Start Small:**\n- Short outings with baby\n- Visit supportive friends\n- Attend mother\'s groups\n- Baby-wearing walks\n\n**Protect Your Energy:**\n- Limit duration (1-2 hours)\n- Choose supportive people\n- Have exit strategy ready\n- Don\'t over-schedule',
                    color: '#10B981',
                  },
                  {
                    id: 'card-intimacy',
                    frontContent: 'Intimacy & Connection',
                    frontImage: 'https://images.unsplash.com/photo-1516589178588-8c6b1c6e7e1e?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Reconnecting with Partner\n\n**Non-Sexual Intimacy First:**\n- Massage and touch\n- Conversation and sharing\n- Cuddling and closeness\n- Shared baby care\n\n**Sexual Activity:**\n- Wait until cleared by doctor (usually 6 weeks)\n- Use lubrication (hormones cause dryness)\n- Go slowly and communicate\n- Consider contraception',
                    color: '#EC4899',
                  },
                  {
                    id: 'card-work',
                    frontContent: 'Work Considerations',
                    frontImage: 'https://images.unsplash.com/photo-1497032628192-86f99e76a2a4?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Planning Your Return\n\n**If Returning to Work:**\n- Discuss flexible hours\n- Plan pumping schedule\n- Arrange childcare\n- Practice separation\n\n**Know Your Rights:**\n- Maternity leave policies\n- Pumping accommodations\n- Flexible work options\n- Gradual return programs',
                    color: '#3B82F6',
                  },
                ],
                layout: 'grid',
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-week5-ritual',
          layout: 'full',
          blocks: [
            {
              id: 'week5-ritual',
              type: 'text',
              props: {
                content: '## The Closing Ceremony\n\nIn many traditions, the end of the 40 days is marked by a ceremony—a ritual that honors the transformation and welcomes the mother back to the world.\n\n### Create Your Own Closing Ritual:\n\n**1. Reflect** (15 minutes)\nJournal about your journey: What did you learn? How have you changed? What are you grateful for?\n\n**2. Release** (10 minutes)\nWrite down any fears, worries, or negative thoughts. Burn the paper (safely) or tear it into tiny pieces.\n\n**3. Receive** (15 minutes)\nAsk your partner, family, or friends to share words of affirmation, support, and appreciation for you as a mother.\n\n**4. Renew** (20 minutes)\nTake a ritual bath with herbs, flowers, or essential oils. Visualize washing away the old and emerging as the new you.\n\n**5. Celebrate** (Varies)\nShare a special meal with loved ones. Present your baby to your community. Mark the moment.',
                fontSize: 'lg',
                textColor: '#78350F',
                alignment: 'left',
              },
            },
          ],
        },
        {
          id: 'section-week5-audio',
          layout: 'full',
          blocks: [
            {
              id: 'week5-audio',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Guided Visualization: Your Emergence',
                description: 'A 10-minute guided meditation to honor your transformation and prepare for your next chapter',
                duration: '10:00',
                transcript: '[Transcript] Find a comfortable position. Close your eyes. Take a deep breath in... and out. Imagine yourself standing at the entrance of a sacred space. Behind you lie 40 days of healing, rest, and transformation...',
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

    // SCENE 5: Course Completion
    {
      id: 'scene-completion',
      type: 'summary',
      description: 'Celebrate your transformation and carry the wisdom forward',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #FBBF24 0%, #F59E0B 100%)',
      },
      sections: [
        {
          id: 'section-completion-hero',
          layout: 'full',
          blocks: [
            {
              id: 'completion-hero',
              type: 'hero',
              props: {
                title: 'You Have Completed the Sacred 40 Days 🌟',
                subtitle: 'You carry within you the wisdom of generations of mothers. You have honored your body, your baby, and your transformation. This is not an ending—it is a beginning.',
                alignment: 'center',
                showConfetti: true,
              },
            },
          ],
        },
        {
          id: 'section-completion-wisdom',
          layout: 'full',
          blocks: [
            {
              id: 'completion-wisdom',
              type: 'text',
              props: {
                content: '## The Wisdom You Carry\n\n### 🌺 Rest Is Sacred\nYou\'ve learned that rest is not weakness—it\'s the foundation of healing. Carry this wisdom forward: you cannot pour from an empty cup.\n\n### 🍲 Food Is Medicine\nYou\'ve discovered how nourishing foods support recovery and milk supply. Continue prioritizing warm, nutrient-dense meals.\n\n### 🤲 Community Is Essential\nYou\'ve experienced the power of support. Continue building your village—motherhood was never meant to be done alone.\n\n### 🕊️ Healing Takes Time\nYou\'ve honored the 40-day timeline. Remember: there is no rush. Your body knows its pace. Trust it.\n\n### 🌸 Tradition Meets Modernity\nYou\'ve blended ancient wisdom with modern understanding. You are the bridge between generations.',
                fontSize: 'lg',
                textColor: '#78350F',
              },
            },
          ],
        },
        {
          id: 'section-completion-resources',
          layout: 'two-column',
          blocks: [
            {
              id: 'completion-resources-list',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'resource-recipes',
                    title: '📄 Download: 40 Traditional Recipes',
                    content: 'A collection of healing recipes from around the world: soups, teas, tonics, and nourishing meals for postpartum recovery.',
                  },
                  {
                    id: 'resource-checklist',
                    title: '✅ Post-40-Day Checklist',
                    content: 'A guide for the next phase: activities to gradually incorporate, warning signs to watch for, and self-care practices to continue.',
                  },
                  {
                    id: 'resource-support',
                    title: '👥 Building Your Village Guide',
                    content: 'How to create and maintain a support network: identifying helpers, communicating needs, and building lasting community.',
                  },
                ],
              },
            },
            {
              id: 'completion-next-courses',
              type: 'text',
              props: {
                content: '## Continue Your Learning\n\n**Recommended Next Courses:**\n\n1. **Breastfeeding Mastery**\n   Deepen your feeding knowledge\n\n2. **Mother\'s Healing Sanctuary**\n   Advanced recovery practices\n\n3. **Postpartum Nutrition Guide**\n   Culinary healing traditions\n\n4. **Mental Wellness Journey**\n   Emotional support toolkit',
                fontSize: 'base',
                textColor: '#78350F',
              },
            },
          ],
        },
        {
          id: 'section-completion-cta',
          layout: 'full',
          blocks: [
            {
              id: 'completion-cta',
              type: 'button',
              props: {
                label: 'Explore More Courses',
                icon: 'arrow-right',
                variant: 'primary',
                size: 'large',
                action: 'navigate',
                destination: '/courses',
              },
            },
          ],
        },
      ],
    },
  ],
  
  completionRules: {
    requiredScenes: ['scene-sacred-intro', 'scene-week-one-two', 'scene-week-three-four', 'scene-week-five-six'],
    minimumProgress: 85,
    requireAllReflections: true,
    certificate: {
      title: 'Sacred 40 Days Graduate',
      description: 'Completed the cultural wisdom journey of traditional postpartum recovery practices.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'intermediate',
    duration: '60-75 minutes',
    category: 'postpartum-recovery',
    tags: ['40-days', 'tradition', 'cultural-wisdom', 'healing', 'rest', 'nutrition'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default fortyDayRecoveryCourse;

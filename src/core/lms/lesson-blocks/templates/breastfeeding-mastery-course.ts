/**
 * Course 3: Breastfeeding Mastery - An Interactive Simulation
 * A hands-on, practical course with simulated feeding scenarios and real-time decision making
 * Features: Interactive latching simulator, position guides, troubleshooting scenarios, pumping masterclass
 */

import { InteractiveLesson } from '../scene-types';

export const breastfeedingMasteryCourse: InteractiveLesson = {
  id: 'course-breastfeeding-mastery',
  title: 'Breastfeeding Mastery: From First Latch to Confident Feeding',
  description: 'Master the art and science of breastfeeding through interactive simulations, expert guidance, and real-world scenarios. Build confidence for every feeding challenge.',
  theme: {
    primaryColor: '#EC4899',
    secondaryColor: '#8B5CF6',
    backgroundColor: '#FDF2F8',
    fontFamily: 'Inter',
  },
  settings: {
    showGlobalProgress: true,
    allowSceneNavigation: true,
    showSceneMenu: true,
    enableAudio: true,
    autoSave: true,
  },
  
  scenes: [
    // SCENE 1: Understanding Your Amazing Body
    {
      id: 'scene-body-science',
      type: 'concept',
      description: 'Learn the fascinating science of lactation',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)',
      },
      sections: [
        {
          id: 'section-science-hero',
          layout: 'full',
          blocks: [
            {
              id: 'science-hero',
              type: 'hero',
              props: {
                title: 'Your Body\'s Superpower',
                subtitle: 'Before we dive into technique, let\'s marvel at what your body can do. Understanding the science of lactation will help you trust your body and solve problems when they arise.',
                alignment: 'center',
                backgroundColor: '#FDF2F8',
                textColor: '#831843',
              },
            },
          ],
        },
        {
          id: 'section-science-anatomy',
          layout: 'full',
          blocks: [
            {
              id: 'science-anatomy',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1559753170-77324023aca7?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-alveoli',
                    x: 50,
                    y: 40,
                    label: 'Alveoli - Milk Factories',
                    content: '### The Milk-Making Clusters\n\n**What They Are:**\nTiny grape-like sacs where milk is produced and stored.\n\n**How They Work:**\n- Prolactin signals them to make milk\n- They extract nutrients from your blood\n- Can store 20-30ml per breast\n\n**Amazing Fact:** Your breasts can make milk on demand based on how much baby removes!',
                    icon: 'circle',
                    color: '#EC4899',
                  },
                  {
                    id: 'hotspot-ducts',
                    x: 50,
                    y: 55,
                    label: 'Milk Ducts - Transport System',
                    content: '### The Highway System\n\n**What They Are:**\nNetwork of tubes carrying milk from alveoli to nipple.\n\n**Diameter:** 2-4mm (wider near nipple)\n\n**Under Baby\'s Control:**\n- Baby\'s suckling triggers oxytocin\n- Ducts widen and contract\n- Milk flows toward nipple\n\n**Fun Fact:** You have 15-20 duct openings per nipple!',
                    icon: 'git-branch',
                    color: '#8B5CF6',
                  },
                  {
                    id: 'hotspot-areola',
                    x: 50,
                    y: 70,
                    label: 'Areola - The Target',
                    content: '### The Perfect Landing Pad\n\n**Purpose:**\n- Visual guide for baby\n- Contains Montgomery glands\n- Glands secrete lubricating oil\n- Oil has familiar scent for baby\n\n**Changes During Pregnancy:**\n- Darkens (becomes more visible)\n- Enlarges\n- Montgomery glands become prominent\n\n**Baby\'s View:** High contrast target to aim for!',
                    icon: 'target',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-nipple',
                    x: 50,
                    y: 75,
                    label: 'Nipple - The Delivery Point',
                    content: '### More Than Meets the Eye\n\n**Types:**\n- Protruding (most common)\n- Flat (still functional!)\n- Inverted (can be helped)\n\n**Nerve Endings:** Highly sensitive for:\n- Triggering let-down reflex\n- Signaling milk release\n- Bonding through touch\n\n**Important:** All types can successfully breastfeed with proper technique!',
                    icon: 'radio',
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
          id: 'section-science-hormones',
          layout: 'full',
          blocks: [
            {
              id: 'science-hormones',
              type: 'process',
              props: {
                title: 'The Hormone Dance',
                steps: [
                  {
                    id: 'step-prolactin',
                    title: 'Prolactin - The Producer',
                    description: 'Produced by pituitary gland. Signals breasts to make milk. Levels highest at night (why night feeds are crucial for supply). More suckling = more prolactin receptors = more milk.',
                    icon: 'factory',
                  },
                  {
                    id: 'step-oxytocin',
                    title: 'Oxytocin - The Ejector',
                    description: 'Triggers let-down reflex. Causes muscles around alveoli to contract. Moves milk through ducts. Also promotes bonding and relaxation. Can be blocked by stress!',
                    icon: 'zap',
                  },
                  {
                    id: 'step-feedback',
                    title: 'Feedback Inhibitor',
                    description: 'Called FIL (Feedback Inhibitor of Lactation). Builds up in breast when full. Signals body to slow production. Emptying breast removes FIL and maintains supply.',
                    icon: 'refresh-cw',
                  },
                  {
                    id: 'step-cycle',
                    title: 'Supply = Demand',
                    description: 'The golden rule: More milk removed = more milk made. Empty breast frequently (8-12 times/day). Night feeds are essential. Skipping feeds signals body to reduce supply.',
                    icon: 'repeat',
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
        label: 'Learn Latching',
        icon: 'arrow-right',
      },
    },

    // SCENE 2: The Perfect Latch - Interactive Training
    {
      id: 'scene-latch-training',
      type: 'simulation',
      description: 'Master the art of achieving a pain-free, effective latch',
      background: {
        type: 'color',
        value: '#FDF2F8',
      },
      sections: [
        {
          id: 'section-latch-intro',
          layout: 'full',
          blocks: [
            {
              id: 'latch-intro',
              type: 'text',
              props: {
                content: '# The Perfect Latch: Your Key to Success\n\nA good latch means:\n- ✅ Comfortable for you (no pain!)\n- ✅ Effective milk transfer\n- ✅ Happy, satisfied baby\n- ✅ Healthy milk supply\n\nLet\'s practice the technique step by step.',
                fontSize: 'xl',
                textColor: '#831843',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-latch-steps',
          layout: 'full',
          blocks: [
            {
              id: 'latch-steps',
              type: 'process',
              props: {
                title: 'The LATCH Technique',
                steps: [
                  {
                    id: 'step-l',
                    title: 'L - Lips Flanged Out',
                    description: 'Baby\'s lips should be rolled outward like fish lips. Both top and bottom lip visible. This creates a seal and stimulates milk flow.',
                    icon: 'L',
                  },
                  {
                    id: 'step-a',
                    title: 'A - Areola in Mouth',
                    description: 'Baby should have more areola above the nipple than below. Aim nipple toward roof of mouth. Asymmetric latch is more effective than centered.',
                    icon: 'A',
                  },
                  {
                    id: 'step-t',
                    title: 'T - Touching Breast',
                    description: 'Baby\'s chin should press into your breast. Nose should be free to breathe. Head slightly tilted back. This position allows effective sucking.',
                    icon: 'T',
                  },
                  {
                    id: 'step-c',
                    title: 'C - Cheeks Rounded',
                    description: 'Cheeks should be full and rounded, not dimpled. Dimpled cheeks mean breaking suction. No clicking or smacking sounds should occur.',
                    icon: 'C',
                  },
                  {
                    id: 'step-h',
                    title: 'H - Hearing Swallows',
                    description: 'Listen for "k" sound of swallowing. See jaw drop and pause. Watch for ear wiggle. These signs confirm milk transfer.',
                    icon: 'H',
                  },
                ],
                layout: 'vertical',
                showProgress: true,
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-latch-scenario',
          layout: 'full',
          blocks: [
            {
              id: 'latch-scenario',
              type: 'scenario',
              props: {
                title: 'Scenario: Your First Latch Attempt',
                context: 'You\'ve just settled into your nursing pillow. Your baby is rooting, mouth wide open. You bring baby to breast. The latch happens quickly, but you feel a sharp, pinching sensation. What do you do?',
                image: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=800',
                choices: [
                  {
                    id: 'choice-endure',
                    label: 'Endure the Pain',
                    description: 'It\'s normal for breastfeeding to hurt at first. Continue feeding.',
                    icon: 'alert-triangle',
                    outcome: {
                      title: 'Not the Right Approach',
                      content: '**Pain is not normal!** While some initial tenderness is common, sharp pain indicates a problem with the latch. Continuing with a bad latch can lead to:\n- Nipple damage and cracking\n- Poor milk transfer\n- Baby frustration\n- Early weaning\n\n**Better approach:** Break the suction and try again.',
                      nextScene: null,
                      points: 0,
                    },
                  },
                  {
                    id: 'choice-break',
                    label: 'Break Suction & Relatch',
                    description: 'Insert finger in baby\'s mouth to break suction, then try again',
                    icon: 'check-circle',
                    outcome: {
                      title: 'Excellent Choice!',
                      content: 'You\'ve made the right decision! Breaking a bad latch is crucial. Here\'s how:\n\n1. Insert clean finger in corner of baby\'s mouth\n2. Wait for suction to release\n3. Remove baby gently\n4. Reposition and try again\n\n**Remember:** A good latch should feel like a tug, not a pinch. Don\'t settle for pain!',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-adjust',
                    label: 'Adjust Baby\'s Position',
                    description: 'Try to fix the latch without breaking suction',
                    icon: 'tool',
                    outcome: {
                      title: 'Partially Correct',
                      content: 'While adjusting position can help, it\'s difficult to fix a bad latch without starting over. Breaking suction allows you to:\n- Properly reposition\n- Wait for a wider mouth\n- Achieve a deeper latch\n\n**Pro Tip:** It\'s better to break and relatch 10 times than to continue with one painful latch.',
                      nextScene: null,
                      points: 50,
                    },
                  },
                ],
                allowBacktracking: true,
                showProgress: true,
              },
            },
          ],
        },
        {
          id: 'section-latch-video',
          layout: 'two-column',
          blocks: [
            {
              id: 'latch-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Achieving the Perfect Latch',
                description: 'Watch a detailed demonstration of proper latching technique',
                thumbnail: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=800',
              },
            },
            {
              id: 'latch-troubleshooting',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'trouble-shallow',
                    title: 'Shallow Latch',
                    content: '**Signs:** Pain, clicking sounds, baby frustrated\n\n**Solutions:**\n- Wait for wider gape (mouth opening)\n- Bring baby to breast quickly\n- Aim nipple to roof of mouth\n- Ensure chin touches breast first',
                  },
                  {
                    id: 'trouble-flat',
                    title: 'Flat or Inverted Nipples',
                    content: '**Solutions:**\n- Use nipple shield temporarily\n- Try breast shells between feeds\n- Pump briefly before feeding\n- Use laid-back position\n\n**Remember:** Most babies can breastfeed from any nipple type with practice!',
                  },
                  {
                    id: 'trouble-refusal',
                    title: 'Baby Refusing to Latch',
                    content: '**Possible Causes:**\n- Flow preference (bottle)\n- Engorgement (too full)\n- Tongue tie\n- Illness or discomfort\n\n**Solutions:**\n- Try when baby is calm, not starving\n- Express milk onto nipple\n- Skin-to-skin contact\n- Seek lactation consultant help',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Explore Positions',
        icon: 'arrow-right',
      },
    },

    // SCENE 3: Position Masterclass
    {
      id: 'scene-positions',
      type: 'exploration',
      description: 'Discover and practice different breastfeeding positions',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #FCE7F3 0%, #FBCFE8 100%)',
      },
      sections: [
        {
          id: 'section-positions-intro',
          layout: 'full',
          blocks: [
            {
              id: 'positions-intro',
              type: 'hero',
              props: {
                title: 'Find Your Perfect Position',
                subtitle: 'There\'s no single "right" position. The best position is the one that works for you and baby. Let\'s explore your options.',
                alignment: 'center',
                backgroundColor: '#FCE7F3',
                textColor: '#831843',
              },
            },
          ],
        },
        {
          id: 'section-positions-guide',
          layout: 'full',
          blocks: [
            {
              id: 'positions-guide',
              type: 'tabs',
              props: {
                style: 'pills',
                position: 'left',
                tabs: [
                  {
                    id: 'tab-cradle',
                    label: 'Cradle Hold',
                    icon: 'baby',
                    content: '### The Classic Position\n\n**Best For:**\n- Full-term babies\n- Established nursers\n- Public feeding\n\n**How To:**\n1. Baby across your lap\n2. Head in crook of your elbow\n3. Arm supports back\n4. Free hand can support breast\n\n**Pro:** Easy to do anywhere\n**Con:** Can be hard with newborns\n\n**💡 Tip:** Use nursing pillow for height',
                  },
                  {
                    id: 'tab-cross',
                    label: 'Cross-Cradle',
                    icon: 'move',
                    content: '### The Newborn Specialist\n\n**Best For:**\n- Newborns and preemies\n- Learning to latch\n- Small babies\n\n**How To:**\n1. Baby across your lap\n2. Opposite arm supports baby\'s neck\n3. Hand cups baby\'s head\n4. Other hand supports breast\n\n**Pro:** Maximum control\n**Con:** Requires both hands\n\n**💡 Tip:** Great for learning proper latch',
                  },
                  {
                    id: 'tab-football',
                    label: 'Football Hold',
                    icon: 'award',
                    content: '### The C-Section Favorite\n\n**Best For:**\n- C-section recovery\n- Large breasts\n- Twins\n- Forceful letdown\n\n**How To:**\n1. Baby tucked under arm like football\n2. Head at breast level\n3. Legs behind you\n4. Hand supports head\n\n**Pro:** Avoids incision area\n**Con:** Needs practice\n\n**💡 Tip:** Use pillows for support',
                  },
                  {
                    id: 'tab-side',
                    label: 'Side-Lying',
                    icon: 'moon',
                    content: '### The Night Feed Savior\n\n**Best For:**\n- Night feeds\n- Tired mothers\n- C-section recovery\n- Co-sleeping safely\n\n**How To:**\n1. Lie on your side\n2. Baby on side facing you\n3. Mouth at nipple level\n4. Support back with blanket\n\n**Pro:** You can rest while feeding\n**Con:** Easy to fall asleep\n\n**⚠️ Safety:** Clear bed of hazards',
                  },
                  {
                    id: 'tab-laidback',
                    label: 'Laid-Back',
                    icon: 'sun',
                    content: '### The Natural Approach\n\n**Best For:**\n- Newborns\n- Triggering instincts\n- Relaxation\n- Skin-to-skin\n\n**How To:**\n1. Recline at 45-degree angle\n2. Baby tummy-down on your chest\n3. Support, don\'t direct\n4. Let baby crawl to breast\n\n**Pro:** Triggers baby\'s instincts\n**Con:** Less control\n\n**💡 Tip:** Great for bonding and natural latch',
                  },
                  {
                    id: 'tab-koala',
                    label: 'Koala Hold',
                    icon: 'star',
                    content: '### The Upright Option\n\n**Best For:**\n- Older babies\n- Reflux babies\n- Fast letdown\n\n**How To:**\n1. Baby straddles your thigh\n2. Facing breast\n3. Head at nipple level\n4. Support back\n\n**Pro:** Reduces reflux\n**Con:** Needs core strength\n\n**💡 Tip:** Works well in carrier',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-positions-quiz',
          layout: 'full',
          blocks: [
            {
              id: 'positions-quiz',
              type: 'scenario',
              props: {
                title: 'Position Selection Challenge',
                context: 'It\'s 3 AM. You\'ve just had a C-section 5 days ago. Your incision is still tender. Your baby is crying to feed. You\'re exhausted. Which position should you choose?',
                choices: [
                  {
                    id: 'choice-cradle',
                    label: 'Cradle Hold',
                    description: 'The classic position you\'ve seen in pictures',
                    icon: 'baby',
                    outcome: {
                      title: 'Not Ideal for Your Situation',
                      content: 'While cradle hold is a great position, it puts baby\'s weight near your incision area. For C-section recovery, you need positions that keep pressure off your abdomen.',
                      nextScene: null,
                      points: 25,
                    },
                  },
                  {
                    id: 'choice-side',
                    label: 'Side-Lying',
                    description: 'Lie down and feed while resting',
                    icon: 'moon',
                    outcome: {
                      title: 'Perfect Choice!',
                      content: 'Excellent! Side-lying is ideal for:\n- ✅ C-section recovery (no pressure on incision)\n- ✅ Night feeds (you can rest)\n- ✅ Exhausted mothers\n\n**Bonus:** You might even catch some sleep while baby feeds!',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-football',
                    label: 'Football Hold',
                    description: 'Tuck baby under your arm',
                    icon: 'award',
                    outcome: {
                      title: 'Great Choice!',
                      content: 'Football hold is excellent for C-section recovery! It keeps baby\'s legs and body away from your incision while giving you good control. Use pillows for support.',
                      nextScene: null,
                      points: 150,
                    },
                  },
                ],
                allowBacktracking: true,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Master Pumping',
        icon: 'arrow-right',
      },
    },

    // SCENE 4: Pumping Masterclass
    {
      id: 'scene-pumping',
      type: 'concept',
      description: 'Become a pumping pro with expert techniques',
      background: {
        type: 'color',
        value: '#FDF2F8',
      },
      sections: [
        {
          id: 'section-pumping-intro',
          layout: 'full',
          blocks: [
            {
              id: 'pumping-intro',
              type: 'text',
              props: {
                content: '# Pumping: Your Milk-Saving Superpower\n\nWhether you\'re returning to work, building a stash, or exclusively pumping, mastering this skill is essential. Let\'s learn everything you need to know.',
                fontSize: 'xl',
                textColor: '#831843',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-pumping-types',
          layout: 'full',
          blocks: [
            {
              id: 'pumping-types',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-manual',
                    frontContent: 'Manual Pumps',
                    frontImage: 'https://images.unsplash.com/photo-1559753170-77324023aca7?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Hand Expression\n\n**Best For:**\n- Occasional use\n- Relief from engorgement\n- Emergency situations\n- Budget-conscious moms\n\n**Pros:**\n- Portable\n- Quiet\n- Inexpensive\n- Good control\n\n**Cons:**\n- Time-consuming\n- Hand fatigue\n- Less efficient',
                    color: '#EC4899',
                  },
                  {
                    id: 'card-electric',
                    frontContent: 'Electric Single',
                    frontImage: 'https://images.unsplash.com/photo-1559753170-77324023aca7?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Single Electric\n\n**Best For:**\n- Occasional pumping\n- Building small stash\n- Stay-at-home moms\n\n**Pros:**\n- Faster than manual\n- Less expensive than double\n- Portable\n\n**Cons:**\n- One breast at a time\n- Longer sessions\n- Still need electricity/batteries',
                    color: '#8B5CF6',
                  },
                  {
                    id: 'card-double',
                    frontContent: 'Double Electric',
                    frontImage: 'https://images.unsplash.com/photo-1559753170-77324023aca7?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Double Electric ⭐ Recommended\n\n**Best For:**\n- Working moms\n- Exclusive pumpers\n- Building large stash\n- Regular pumping\n\n**Pros:**\n- Cuts time in half\n- Better milk removal\n- More efficient\n- Hands-free options\n\n**Cons:**\n- More expensive\n- Less portable',
                    color: '#10B981',
                  },
                  {
                    id: 'card-wearable',
                    frontContent: 'Wearable Pumps',
                    frontImage: 'https://images.unsplash.com/photo-1559753170-77324023aca7?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Hands-Free Wearable\n\n**Best For:**\n- Active moms\n- Working professionals\n- Multitaskers\n\n**Pros:**\n- Completely hands-free\n- Discreet\n- Pump anywhere\n- Freedom of movement\n\n**Cons:**\n- Expensive\n- May be less efficient\n- Learning curve',
                    color: '#F59E0B',
                  },
                ],
                layout: 'grid',
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-pumping-process',
          layout: 'full',
          blocks: [
            {
              id: 'pumping-process',
              type: 'process',
              props: {
                title: 'The Perfect Pump Session',
                steps: [
                  {
                    id: 'step-setup',
                    title: 'Setup & Sanitize',
                    description: 'Wash hands thoroughly. Ensure pump parts are clean and dry. Find comfortable, private space. Have storage bags/containers ready.',
                    icon: '1',
                  },
                  {
                    id: 'step-stimulate',
                    title: 'Stimulate Let-Down',
                    description: 'Start with quick, light suction (massage mode). Look at baby or baby photo. Smell baby\'s blanket. Relax shoulders and breathe.',
                    icon: '2',
                  },
                  {
                    id: 'step-express',
                    title: 'Express Mode',
                    description: 'Switch to slower, stronger suction. Adjust to comfortable level (shouldn\'t hurt!). Pump until flow slows. Switch between massage and express as needed.',
                    icon: '3',
                  },
                  {
                    id: 'step-massage',
                    title: 'Breast Massage',
                    description: 'Massage breasts during pumping. Compress different areas. Watch for clogged ducts. This increases output by up to 50%!',
                    icon: '4',
                  },
                  {
                    id: 'step-finish',
                    title: 'Finish & Store',
                    description: 'Pump until breasts feel soft (15-20 min typical). Label milk with date. Cool in fridge or freeze immediately. Clean pump parts.',
                    icon: '5',
                  },
                ],
                layout: 'horizontal',
                showProgress: true,
              },
            },
          ],
        },
        {
          id: 'section-pumping-tips',
          layout: 'two-column',
          blocks: [
            {
              id: 'pumping-tips',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'tip-schedule',
                    title: '⏰ Pumping Schedule',
                    content: '**Building Supply:**\n- Pump every 2-3 hours\n- Include 1-2 night pumps\n- Match baby\'s feeding frequency\n\n**Maintaining Supply:**\n- Pump every 3-4 hours\n- At least 8 times per day\n- Don\'t go more than 5 hours\n\n**Work Schedule:**\n- Pump every 3 hours at work\n- Match baby\'s feeding times\n- Pump on commute if possible',
                  },
                  {
                    id: 'tip-output',
                    title: '📊 Normal Output',
                    content: '**First Weeks:**\n- Drops to 1 oz per session\n\n**Established Supply:**\n- 0.5-2 oz per breast\n- 1-4 oz total per session\n\n**Power Pumping:**\n- Can increase output\n- 20 min pump, 10 rest, 10 pump\n- Mimics cluster feeding',
                  },
                  {
                    id: 'tip-storage',
                    title: '🧊 Storage Guidelines',
                    content: '**Room Temp:** 4 hours (77°F or cooler)\n\n**Refrigerator:** 4 days\n\n**Freezer:** 6 months (best) to 12 months\n\n**Thawed Milk:**\n- Use within 24 hours\n- Never refreeze\n\n**Label:** Date and amount',
                  },
                ],
              },
            },
            {
              id: 'pumping-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Pumping Technique Demonstration',
                description: 'Watch a complete pumping session with tips for maximizing output',
                thumbnail: 'https://images.unsplash.com/photo-1559753170-77324023aca7?auto=format&fit=crop&q=80&w=800',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Troubleshoot Challenges',
        icon: 'arrow-right',
      },
    },

    // SCENE 5: Troubleshooting Common Issues
    {
      id: 'scene-troubleshooting',
      type: 'scenario',
      description: 'Solve real breastfeeding challenges with expert solutions',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #FBCFE8 0%, #F9A8D4 100%)',
      },
      sections: [
        {
          id: 'section-trouble-intro',
          layout: 'full',
          blocks: [
            {
              id: 'trouble-intro',
              type: 'hero',
              props: {
                title: 'Challenge Solutions',
                subtitle: 'Every breastfeeding journey has obstacles. Let\'s equip you with solutions for the most common challenges.',
                alignment: 'center',
                backgroundColor: '#FBCFE8',
                textColor: '#831843',
              },
            },
          ],
        },
        {
          id: 'section-trouble-scenarios',
          layout: 'full',
          blocks: [
            {
              id: 'trouble-scenario-1',
              type: 'scenario',
              props: {
                title: 'Challenge: Engorgement',
                context: 'It\'s day 5. Your milk has come in with a vengeance. Your breasts are rock hard, hot, and painful. Baby is having trouble latching because your nipple is flat from the pressure. What do you do?',
                choices: [
                  {
                    id: 'choice-pump',
                    label: 'Pump to Empty',
                    description: 'Pump both breasts completely to relieve pressure',
                    icon: 'droplet',
                    outcome: {
                      title: 'Caution Needed',
                      content: 'While pumping can provide relief, pumping to empty signals your body to make MORE milk, worsening engorgement. **Better approach:** Pump or hand express just enough to soften the areola for baby to latch.',
                      nextScene: null,
                      points: 50,
                    },
                  },
                  {
                    id: 'choice-cold',
                    label: 'Apply Cold & Express',
                    description: 'Use cold compresses and hand express a little',
                    icon: 'snowflake',
                    outcome: {
                      title: 'Excellent Approach!',
                      content: 'Perfect! This is the right approach:\n\n1. **Cold compress** (20 min) to reduce swelling\n2. **Hand express** or pump just enough to soften areola\n3. **Baby latches** more easily\n4. **After feeding:** Apply cold again\n\n**Bonus Tip:** Reverse pressure softening can help flatten the areola for easier latching.',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-wait',
                    label: 'Wait It Out',
                    description: 'This is normal and will resolve on its own',
                    icon: 'clock',
                    outcome: {
                      title: 'Risky Approach',
                      content: 'While engorgement is normal, ignoring it can lead to:\n- Mastitis (infection)\n- Plugged ducts\n- Reduced milk supply\n- Baby unable to feed\n\n**Action needed:** Relieve pressure enough for baby to latch, then feed frequently.',
                      nextScene: null,
                      points: 25,
                    },
                  },
                ],
                allowBacktracking: true,
              },
            },
          ],
        },
        {
          id: 'section-trouble-more',
          layout: 'full',
          blocks: [
            {
              id: 'trouble-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'issue-sore',
                    title: 'Sore, Cracked Nipples',
                    content: '**Causes:**\n- Poor latch\n- Thrush infection\n- Incorrect pump suction\n\n**Solutions:**\n- Fix latch (most common cause)\n- Apply breast milk to nipples after feeding\n- Use hydrogel pads\n- Air dry nipples\n- Lanolin cream (if not allergic)\n\n**⚠️ See Doctor If:** Bleeding, severe pain, signs of infection',
                  },
                  {
                    id: 'issue-low',
                    title: 'Low Milk Supply',
                    content: '**Signs:**\n- Fewer than 6 wet diapers/day\n- Baby not gaining weight\n- Baby constantly hungry\n\n**Solutions:**\n- Feed more frequently (every 2 hours)\n- Power pump (20-10-10-10 pattern)\n- Ensure good latch and milk transfer\n- Stay hydrated and nourished\n- Consider galactagogues (oats, fenugreek)\n- Rest and reduce stress\n\n**⚠️ Consult Lactation Consultant:** For personalized help',
                  },
                  {
                    id: 'issue-mastitis',
                    title: 'Mastitis Warning',
                    content: '**Signs:**\n- Flu-like symptoms (fever, chills)\n- Red, hot area on breast\n- Painful lump\n\n**Immediate Actions:**\n- Continue breastfeeding (important!)\n- Feed from affected breast first\n- Apply warm compress before feeding\n- Massage area during feeding\n- Rest and stay hydrated\n\n**⚠️ See Doctor:** If fever > 101°F or symptoms worsen. Antibiotics may be needed.',
                  },
                  {
                    id: 'issue-thrush',
                    title: 'Thrush (Yeast Infection)',
                    content: '**Signs:**\n- Shooting breast pain during/after feeds\n- White patches in baby\'s mouth\n- Shiny or flaky nipples\n\n**Treatment:**\n- Both mom and baby need treatment\n- Antifungal cream for nipples\n- Oral drops for baby\n- Wash bras, pads in hot water\n- Change breast pads frequently\n\n**Prevention:**\n- Air dry nipples\n- Change pads often\n- Treat vaginal yeast promptly',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Complete Course',
        icon: 'award',
      },
    },

    // SCENE 6: Course Completion
    {
      id: 'scene-completion',
      type: 'summary',
      description: 'Celebrate your breastfeeding mastery',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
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
                title: 'You\'re a Breastfeeding Pro! 🎉',
                subtitle: 'From understanding your body\'s amazing abilities to mastering latches, positions, and pumping—you\'re equipped for breastfeeding success.',
                alignment: 'center',
                showConfetti: true,
              },
            },
          ],
        },
        {
          id: 'section-completion-summary',
          layout: 'full',
          blocks: [
            {
              id: 'completion-summary',
              type: 'text',
              props: {
                content: '## Your Breastfeeding Toolkit\n\n### 🧠 Knowledge\n- Understanding lactation science\n- LATCH technique mastery\n- Position variety for any situation\n\n### 💪 Skills\n- Achieving pain-free latches\n- Breaking and relatching correctly\n- Pumping efficiently\n- Troubleshooting challenges\n\n### 🤲 Support Resources\n- Lactation consultant contacts\n- Support group information\n- Emergency helplines\n\n---\n\n**Remember:** Every drop of breast milk is a gift. Whether you breastfeed for one day or one year, you\'re giving your baby something precious.',
                fontSize: 'lg',
                textColor: '#FFFFFF',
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
                    id: 'resource-positions',
                    title: '📄 Download: Position Guide',
                    content: 'Illustrated guide to all breastfeeding positions with step-by-step instructions.',
                  },
                  {
                    id: 'resource-pumping',
                    title: '📊 Pumping Schedule Templates',
                    content: 'Customizable schedules for building supply, returning to work, and exclusive pumping.',
                  },
                  {
                    id: 'resource-troubleshoot',
                    title: '🔧 Quick Troubleshooting Guide',
                    content: 'One-page reference for common issues and immediate solutions.',
                  },
                ],
              },
            },
            {
              id: 'completion-next',
              type: 'text',
              props: {
                content: '## Continue Learning\n\n**Recommended Next:**\n\n1. **Baby\'s First Week**\n   Day-by-day newborn care\n\n2. **Postpartum Nutrition**\n   Foods for milk supply\n\n3. **Mental Wellness Journey**\n   Emotional support for mothers',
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
    requiredScenes: ['scene-body-science', 'scene-latch-training', 'scene-positions', 'scene-pumping'],
    minimumProgress: 80,
    requireAllReflections: false,
    certificate: {
      title: 'Breastfeeding Mastery Certificate',
      description: 'Successfully completed comprehensive breastfeeding training with interactive simulations.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'intermediate',
    duration: '50-65 minutes',
    category: 'breastfeeding',
    tags: ['breastfeeding', 'latch', 'pumping', 'positions', 'troubleshooting', 'milk-supply'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default breastfeedingMasteryCourse;

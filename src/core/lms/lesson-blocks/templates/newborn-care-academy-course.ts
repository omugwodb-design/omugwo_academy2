/**
 * Course 6: Newborn Care Academy - An Interactive Training Program
 * A comprehensive, hands-on training course covering all aspects of newborn care
 * Features: Interactive demonstrations, skill-building modules, safety training, expert guidance
 */

import { InteractiveLesson } from '../scene-types';

export const newbornCareAcademyCourse: InteractiveLesson = {
  id: 'course-newborn-care-academy',
  title: 'Newborn Care Academy: Your Complete Training Program',
  description: 'Master every aspect of newborn care through interactive training modules. From diaper changes to bathing, from safety to soothing, build the skills and confidence you need to care for your baby.',
  theme: {
    primaryColor: '#059669',
    secondaryColor: '#0891B2',
    backgroundColor: '#ECFDF5',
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
    // SCENE 1: Academy Welcome
    {
      id: 'scene-academy-welcome',
      type: 'welcome',
      description: 'Welcome to Newborn Care Academy',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(5, 150, 105, 0.8)',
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
                image: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
                title: 'Welcome to the Academy',
                subtitle: 'You\'re about to become a certified newborn care expert. Through hands-on training, interactive demonstrations, and expert guidance, you\'ll master every skill you need to care for your baby with confidence.',
                alignment: 'center',
                overlayOpacity: 0.6,
                overlayColor: '#059669',
                showBadge: true,
                badgeText: 'Training Program',
                badgeIcon: 'award',
              },
            },
          ],
        },
        {
          id: 'section-welcome-modules',
          layout: 'single',
          blocks: [
            {
              id: 'welcome-modules',
              type: 'process',
              props: {
                title: 'Your Training Modules',
                steps: [
                  {
                    id: 'module-diaper',
                    title: 'Diaper Care Mastery',
                    description: 'Learn the art of clean, efficient diaper changes. Handle meconium, prevent rashes, and master both cloth and disposable diapers.',
                    icon: '1',
                  },
                  {
                    id: 'module-bath',
                    title: 'Bathing & Hygiene',
                    description: 'Safe bathing techniques, sponge baths, cord care, and daily hygiene routines for your newborn.',
                    icon: '2',
                  },
                  {
                    id: 'module-soothing',
                    title: 'Soothing & Comfort',
                    description: 'Master the 5 S\'s, understand crying, and learn techniques to calm any baby.',
                    icon: '3',
                  },
                  {
                    id: 'module-sleep',
                    title: 'Sleep & Safety',
                    description: 'Safe sleep practices, SIDS prevention, sleep environment setup, and establishing routines.',
                    icon: '4',
                  },
                  {
                    id: 'module-health',
                    title: 'Health & Wellness',
                    description: 'Recognize warning signs, take temperatures, care for common issues, and know when to call the doctor.',
                    icon: '5',
                  },
                ],
                layout: 'horizontal',
                showProgress: true,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Begin Training',
        icon: 'arrow-right',
      },
    },

    // SCENE 2: Diaper Care Mastery
    {
      id: 'scene-diaper-care',
      type: 'simulation',
      description: 'Master the art of diaper changes',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #ECFDF5 0%, #D1FAE5 100%)',
      },
      sections: [
        {
          id: 'section-diaper-intro',
          layout: 'single',
          blocks: [
            {
              id: 'diaper-intro',
              type: 'hero',
              props: {
                title: 'Module 1: Diaper Care Mastery',
                subtitle: 'You\'ll change 2,000+ diapers in the first year. Let\'s make sure you\'re doing it right. This module covers everything from basic changes to rash prevention.',
                alignment: 'center',
                backgroundColor: '#ECFDF5',
                textColor: '#064E3B',
              },
            },
          ],
        },
        {
          id: 'section-diaper-steps',
          layout: 'single',
          blocks: [
            {
              id: 'diaper-steps',
              type: 'process',
              props: {
                title: 'The Perfect Diaper Change',
                steps: [
                  {
                    id: 'step-prep',
                    title: 'Prepare Station',
                    description: 'Gather supplies: clean diaper, wipes, cream (if needed), changing pad. Everything within arm\'s reach. Never leave baby unattended.',
                    icon: '1',
                  },
                  {
                    id: 'step-safe',
                    title: 'Safety First',
                    description: 'Lay baby on pad. Keep one hand on baby at all times. Use safety strap if available. Distract with toy or song.',
                    icon: '2',
                  },
                  {
                    id: 'step-remove',
                    title: 'Remove & Assess',
                    description: 'Unfasten tabs. Lift legs gently (never pull by feet!). Assess contents. For boys: cover penis (prevent spray!).',
                    icon: '3',
                  },
                  {
                    id: 'step-clean',
                    title: 'Clean Thoroughly',
                    description: 'Wipe front to back (always!). Clean all creases and folds. For girls: wipe from front to back to prevent UTIs. Pat dry.',
                    icon: '4',
                  },
                  {
                    id: 'step-protect',
                    title: 'Protect Skin',
                    description: 'Apply barrier cream if redness or rash. Let air dry if possible (1-2 minutes). For rash: expose to air frequently.',
                    icon: '5',
                  },
                  {
                    id: 'step-new',
                    title: 'New Diaper On',
                    description: 'Slide fresh diaper under. Fasten snugly (two fingers should fit). Ensure leg cuffs are out (prevent leaks!).',
                    icon: '6',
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
          id: 'section-diaper-scenarios',
          layout: 'single',
          blocks: [
            {
              id: 'diaper-scenario-1',
              type: 'scenario',
              props: {
                title: 'Scenario: The Meconium Mess',
                context: 'Your 2-day-old baby has just had their third meconium diaper. It\'s sticky, black, tar-like, and has leaked out the sides of the diaper onto their clothes. How do you handle this?',
                image: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=800',
                choices: [
                  {
                    id: 'choice-water',
                    label: 'Use Warm Water & Cotton',
                    description: 'Meconium is sticky; water works best',
                    icon: 'droplet',
                    outcome: {
                      title: 'Expert Technique!',
                      content: 'Perfect! Meconium is extremely sticky and wipes alone may not work well. Here\'s the technique:\n\n1. **Warm water**: Dampen cotton balls or washcloth\n2. **Gentle patting**: Don\'t scrub (delicate skin!)\n3. **Work from outside in**: Clean the spread areas first\n4. **Multiple passes**: May need several cotton balls\n5. **Pat dry**: Air dry if possible\n\n**Pro Tip:** Meconium passes in 2-3 days. After that, stools become easier to clean!',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-wipes',
                    label: 'Use Lots of Baby Wipes',
                    description: 'Keep wiping until clean',
                    icon: 'refresh-cw',
                    outcome: {
                      title: 'Will Work, But...',
                      content: 'Baby wipes can work, but you\'ll use many and may irritate baby\'s skin from friction. **Better approach:** Start with warm water for meconium, then finish with wipes. The water breaks down the stickiness more gently.',
                      nextScene: null,
                      points: 75,
                    },
                  },
                  {
                    id: 'choice-bath',
                    label: 'Give a Quick Bath',
                    description: 'This needs a full cleaning',
                    icon: 'bath',
                    outcome: {
                      title: 'Effective But...',
                      content: 'A bath will definitely work, but:\n- You\'ll give many baths if you do this every time\n- Newborns shouldn\'t be bathed too frequently\n- Sponge baths are recommended until cord falls off\n\n**Better:** Clean the area with warm water, save baths for truly messy situations. This is normal newborn life!',
                      nextScene: null,
                      points: 50,
                    },
                  },
                ],
                allowBacktracking: true,
              },
            },
          ],
        },
        {
          id: 'section-diaper-tips',
          layout: 'two-column',
          blocks: [
            {
              id: 'diaper-tips-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Diaper Change Demonstration',
                description: 'Watch a complete demonstration of proper diaper changing technique',
                thumbnail: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=800',
              },
            },
            {
              id: 'diaper-tips-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'tip-rash',
                    title: 'Preventing Diaper Rash',
                    content: '**Causes:**\n- Moisture\n- Friction\n- Acidic stools\n- Yeast infection\n\n**Prevention:**\n- Change frequently (every 2-3 hours)\n- Let air dry before new diaper\n- Use barrier cream (zinc oxide)\n- Avoid wipes with alcohol/fragrance\n\n**Treatment:**\n- Air time (no diaper for periods)\n- Thick barrier cream\n- Call doctor if blisters or fever',
                  },
                  {
                    id: 'tip-boy',
                    title: 'Boy-Specific Tips',
                    content: '**The Fountain Effect:**\nAlways cover penis with wipe or cloth during changes. Exposure to air triggers urination!\n\n**Direction:**\nPoint penis down in diaper to prevent leaks up the front.\n\n**Circumcision Care:**\n- Apply petroleum jelly (if instructed)\n- Watch for infection signs\n- Healing takes 7-10 days',
                  },
                  {
                    id: 'tip-girl',
                    title: 'Girl-Specific Tips',
                    content: '**Front to Back - Always!**\nWiping back to front can introduce bacteria from anus to urethra, causing UTIs.\n\n**Normal Discharge:**\nNewborn girls may have white or slightly bloody discharge (hormones from mom). This is normal.\n\n**Clean Gently:**\nDon\'t scrub inside labia. External cleaning is sufficient.',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Bathing',
        icon: 'arrow-right',
      },
    },

    // SCENE 3: Bathing & Hygiene
    {
      id: 'scene-bathing-hygiene',
      type: 'simulation',
      description: 'Master safe bathing techniques',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(8, 145, 178, 0.8)',
      },
      sections: [
        {
          id: 'section-bath-intro',
          layout: 'single',
          blocks: [
            {
              id: 'bath-intro',
              type: 'hero',
              props: {
                title: 'Module 2: Bathing & Hygiene',
                subtitle: 'Bathing a newborn can feel intimidating, but with proper technique, it becomes a beautiful bonding experience. Let\'s master the art of safe, gentle bathing.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-bath-sponge',
          layout: 'single',
          blocks: [
            {
              id: 'bath-sponge-tabs',
              type: 'tabs',
              props: {
                style: 'pills',
                position: 'left',
                tabs: [
                  {
                    id: 'tab-sponge',
                    label: 'Sponge Baths',
                    icon: 'droplet',
                    content: '### Until Cord Falls Off (1-3 weeks)\n\n**Why Sponge Baths:**\nUmbilical cord must stay dry to heal properly. No submersion until it falls off.\n\n**Technique:**\n1. **Prepare**: Warm room, basin of warm water, washcloth, towel\n2. **Undress**: Keep baby wrapped in towel, expose one area at a time\n3. **Face**: Water only, no soap. Wipe eyes from inside corner out.\n4. **Body**: Washcloth with mild soap, rinse well\n5. **Diaper area**: Last, clean thoroughly\n6. **Dry**: Pat dry, especially creases\n\n**Frequency:** 2-3 times per week (over-bathing dries skin)',
                  },
                  {
                    id: 'tab-tub',
                    label: 'Tub Baths',
                    icon: 'bath',
                    content: '### After Cord Falls Off\n\n**Preparation:**\n- Room temperature: 75-80°F\n- Water temperature: 100°F (test with wrist or elbow)\n- Fill tub: 2-3 inches of water only\n- Never add water with baby in tub\n\n**Technique:**\n1. **Support**: One hand under head and neck, one under bottom\n2. **Lower gently**: Feet first, supporting head\n3. **Wash**: Use mild soap, wash top to bottom\n4. **Rinse**: Cup water gently over body\n5. **Lift out**: Support head and bottom, wrap immediately\n\n**Duration:** 5-10 minutes maximum',
                  },
                  {
                    id: 'tab-cord',
                    label: 'Cord Care',
                    icon: 'heart',
                    content: '### Umbilical Cord Care\n\n**Keep It:**\n- Clean and dry\n- Exposed to air\n- Diaper folded below cord\n\n**Don\'t:**\n- Submerge in water\n- Pull or twist\n- Cover with diaper\n- Use alcohol (unless instructed)\n\n**Normal Signs:**\n- Drying and shrinking\n- Color change from yellow to brown to black\n- Small amount of dried blood\n\n**Call Doctor If:**\n- Redness around base\n- Foul smell\n- Active bleeding\n- Pus or discharge\n- Doesn\'t fall off by 3 weeks',
                  },
                  {
                    id: 'tab-skin',
                    label: 'Skin Care',
                    icon: 'sun',
                    content: '### Newborn Skin Basics\n\n**Normal Findings:**\n- Dry, peeling skin (normal!)\n- Milia (tiny white bumps on nose)\n- Baby acne (weeks 3-6)\n- Mongolian spots (blue-gray patches)\n\n**Care:**\n- **No soap needed** for first few weeks\n- **Water only** is often sufficient\n- **No lotions** needed (may irritate)\n- **Pat dry**, don\'t rub\n\n**Craddle Cap:**\n- Scaly patches on scalp\n- Brush gently with soft brush\n- Wash with mild shampoo\n- Resolves on its own',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-bath-scenario',
          layout: 'single',
          blocks: [
            {
              id: 'bath-scenario',
              type: 'scenario',
              props: {
                title: 'Scenario: Baby Hates the Bath',
                context: 'You\'ve prepared the tub perfectly. The water is warm, everything is ready. But the moment you lower your 3-week-old into the water, they scream bloody murder. They\'re crying, you\'re stressed, and nothing seems to calm them. What do you do?',
                choices: [
                  {
                    id: 'choice-rush',
                    label: 'Rush Through It',
                    description: 'Get it over with quickly so baby stops crying',
                    icon: 'zap',
                    outcome: {
                      title: 'Not Ideal',
                      content: 'Rushing can lead to:\n- Missing spots\n- Not rinsing soap thoroughly\n- Accidents from hurrying\n- Creating negative bath associations\n\n**Better approach:** Calm yourself first, then help baby calm down. Bath time should be positive, not traumatic.',
                      nextScene: null,
                      points: 25,
                    },
                  },
                  {
                    id: 'choice-stop',
                    label: 'Stop & Try Again Later',
                    description: 'Take baby out, calm them, try another time',
                    icon: 'pause',
                    outcome: {
                      title: 'Valid Approach',
                      content: 'Sometimes stopping is the right choice. Here\'s how to regroup:\n\n1. **Wrap baby** immediately in warm towel\n2. **Calm and comfort** until crying stops\n3. **Assess**: Are they hungry? Tired? Cold?\n4. **Try again** when baby is calm and happy\n\n**Pro Tip:** Many babies prefer baths when not hungry or overtired. Try after a feed and nap.',
                      nextScene: null,
                      points: 150,
                    },
                  },
                  {
                    id: 'choice-adjust',
                    label: 'Adjust & Continue',
                    description: 'Make bath more comfortable and continue',
                    icon: 'settings',
                    outcome: {
                      title: 'Expert Solution!',
                      content: 'Perfect! Here\'s how to turn it around:\n\n1. **Check temperature**: Water may be too warm or cool\n2. **Warm the towel**: Have a warm towel ready for immediate wrapping\n3. **Try swaddle bath**: Wrap baby in light towel, lower in, unwrap slowly\n4. **Gentle pouring**: Pour warm water over body continuously\n5. **Soft voice**: Sing or talk calmly throughout\n\n**Why it works:** Gradual exposure helps baby adjust. Many babies grow to love baths!',
                      nextScene: null,
                      points: 200,
                    },
                  },
                ],
                allowBacktracking: true,
              },
            },
          ],
        },
        {
          id: 'section-bath-video',
          layout: 'single',
          blocks: [
            {
              id: 'bath-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Complete Bathing Demonstration',
                description: 'Watch a step-by-step guide to safe newborn bathing',
                thumbnail: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=800',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Soothing',
        icon: 'arrow-right',
      },
    },

    // SCENE 4: Soothing & Comfort
    {
      id: 'scene-soothing-comfort',
      type: 'exploration',
      description: 'Master the art of calming your baby',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #D1FAE5 0%, #CFFAFE 100%)',
      },
      sections: [
        {
          id: 'section-soothing-intro',
          layout: 'single',
          blocks: [
            {
              id: 'soothing-intro',
              type: 'hero',
              props: {
                title: 'Module 3: Soothing & Comfort',
                subtitle: 'Every baby cries. It\'s their only way to communicate. Your job isn\'t to stop all crying—it\'s to understand what your baby needs and respond with love. Let\'s master the art of soothing.',
                alignment: 'center',
                backgroundColor: '#D1FAE5',
                textColor: '#064E3B',
              },
            },
          ],
        },
        {
          id: 'section-soothing-5s',
          layout: 'single',
          blocks: [
            {
              id: 'soothing-5s-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-swaddle',
                    x: 20,
                    y: 50,
                    label: 'Swaddle',
                    content: '### The First S: Swaddle\n\n**Why It Works:**\nRecreates the snug feeling of the womb. Prevents startle reflex from waking baby.\n\n**Technique:**\n1. Lay blanket diamond-shaped, fold top corner\n2. Lay baby on back, shoulders at fold\n3. Left arm down, wrap left corner across body\n4. Right arm down, wrap right corner across\n5. Bottom corner up and tuck\n\n**Safety:**\n- Snug but not too tight\n- Hips should be able to move\n- Stop swaddling when baby can roll (8 weeks)',
                    icon: 'box',
                    color: '#059669',
                  },
                  {
                    id: 'hotspot-side',
                    x: 40,
                    y: 35,
                    label: 'Side/Stomach',
                    content: '### The Second S: Side or Stomach\n\n**Why It Works:**\nBack sleeping is safest for sleep, but side/stomach position is calming when held.\n\n**Technique:**\n- Hold baby on their side or stomach\n- Against your chest or arm\n- Only while awake and supervised\n\n**⚠️ Important:**\nAlways place baby on BACK for sleep. Side/stomach is only for soothing while holding.',
                    icon: 'rotate-cw',
                    color: '#0891B2',
                  },
                  {
                    id: 'hotspot-shush',
                    x: 60,
                    y: 40,
                    label: 'Shush',
                    content: '### The Third S: Shush\n\n**Why It Works:**\nWomb is surprisingly loud (like a vacuum cleaner!). White noise is calming.\n\n**Technique:**\n- "Shhhhhh" loudly in baby\'s ear\n- Use white noise machine\n- Run fan, vacuum, or hair dryer\n- White noise apps available\n\n**Volume:**\nShould be as loud as a shower (about 50-60 dB). Not too loud!',
                    icon: 'volume-2',
                    color: '#7C3AED',
                  },
                  {
                    id: 'hotspot-swing',
                    x: 80,
                    y: 45,
                    label: 'Swing',
                    content: '### The Fourth S: Swing\n\n**Why It Works:**\nBaby is used to constant movement from mom walking during pregnancy.\n\n**Technique:**\n- Gentle, rhythmic motion\n- Rocking, swaying, bouncing\n- Baby swing or rocker (supervised!)\n\n**Safety:**\n- Always use straps\n- Never leave unattended\n- Gentle motion only (no vigorous shaking!)\n- Limit swing time to 1-2 hours',
                    icon: 'activity',
                    color: '#EC4899',
                  },
                  {
                    id: 'hotspot-suck',
                    x: 50,
                    y: 65,
                    label: 'Suck',
                    content: '### The Fifth S: Suck\n\n**Why It Works:**\nSucking is instinctive and deeply calming. Non-nutritive sucking reduces stress.\n\n**Options:**\n- Pacifier (after breastfeeding established)\n- Breast (comfort nursing)\n- Clean finger (pad up, nail down)\n- Thumb (baby\'s own)\n\n**Pacifier Tips:**\n- Introduce after 3-4 weeks (if breastfeeding)\n- Don\'t force it\n- Choose one-piece silicone\n- Wean by 6-12 months',
                    icon: 'heart',
                    color: '#F59E0B',
                  },
                ],
                showProgress: true,
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-soothing-crying',
          layout: 'two-column',
          blocks: [
            {
              id: 'soothing-crying-text',
              type: 'text',
              props: {
                content: '## Decoding the Cry\n\n### Hunger Cry:\n- Starts with rooting, sucking hands\n- Escalates to rhythmic "neh" sound\n- Solution: Feed!\n\n### Tired Cry:\n- Rubbing eyes, yawning\n- Whiny, fussy\n- Solution: Sleep!\n\n### Pain Cry:\n- Sudden, high-pitched\n- Long pause, then intense\n- Solution: Check for cause\n\n### Overstimulated:\n- Looking away, arching back\n- Hiccuping, gagging\n- Solution: Quiet, dark space\n\n### Colic:\n- Predictable timing (evening)\n- Intense, inconsolable\n- Solution: The 5 S\'s, patience',
                fontSize: 'base',
                textColor: '#064E3B',
              },
            },
            {
              id: 'soothing-crying-audio',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Calming Techniques Audio Guide',
                description: 'A 10-minute audio guide to soothing your crying baby',
                duration: '10:00',
                transcript: '[Transcript] When your baby cries, your first instinct may be panic. Let\'s change that. Take a breath. Now let\'s work through the checklist...',
              },
            },
          ],
        },
        {
          id: 'section-soothing-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'soothing-reflection',
              type: 'reflection',
              props: {
                prompt: 'What soothing techniques have you tried? What works best for your baby? What situations are most challenging for you?',
                placeholder: 'Reflect on your soothing experiences...',
                backgroundColor: '#D1FAE5',
                textColor: '#064E3B',
                required: true,
                minLength: 75,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Sleep & Safety',
        icon: 'arrow-right',
      },
    },

    // SCENE 5: Sleep & Safety
    {
      id: 'scene-sleep-safety',
      type: 'concept',
      description: 'Create safe sleep environments',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(5, 150, 105, 0.85)',
      },
      sections: [
        {
          id: 'section-sleep-intro',
          layout: 'single',
          blocks: [
            {
              id: 'sleep-intro',
              type: 'hero',
              props: {
                title: 'Module 4: Sleep & Safety',
                subtitle: 'Safe sleep isn\'t just important—it\'s life-saving. Let\'s ensure you know every aspect of creating a safe sleep environment and preventing SIDS.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-sleep-rules',
          layout: 'single',
          blocks: [
            {
              id: 'sleep-rules-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-back',
                    frontContent: 'Back to Sleep',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Always on Back\n\n**Every Sleep, Every Time:**\n- Naps and nighttime\n- Until 1 year old\n- Even if baby can roll\n\n**Why:** Reduces SIDS risk by 50%\n\n**If Baby Rolls:**\nIt\'s okay if baby rolls themselves from back to stomach during sleep. Always START on back.',
                    color: '#059669',
                  },
                  {
                    id: 'card-firm',
                    frontContent: 'Firm Surface',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Firm, Flat Mattress\n\n**Approved:**\n- Safety-certified crib mattress\n- Firm bassinet pad\n- Play yard with firm insert\n\n**Avoid:**\n- Soft mattresses\n- Memory foam\n- Waterbeds\n- Sofas and couches\n\n**Test:** Press down—should snap back, not indent.',
                    color: '#0891B2',
                  },
                  {
                    id: 'card-clear',
                    frontContent: 'Clear Crib',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Bare Is Best\n\n**Remove Everything:**\n- ❌ Pillows\n- ❌ Blankets\n- ❌ Stuffed animals\n- ❌ Bumper pads\n- ❌ Sleep positioners\n\n**Only:** Fitted sheet on firm mattress\n\n**Warmth:** Use sleep sack or wearable blanket instead of loose blankets.',
                    color: '#7C3AED',
                  },
                  {
                    id: 'card-room',
                    frontContent: 'Room Share',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Same Room, Different Surface\n\n**Recommendation:**\n- Baby in your room for 6-12 months\n- In their own crib or bassinet\n- Near your bed for easy access\n\n**Benefits:**\n- 50% reduction in SIDS\n- Easier night feeds\n- Peace of mind\n\n**Not:** Bed-sharing (increases risk)',
                    color: '#EC4899',
                  },
                ],
                layout: 'grid',
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-sleep-sids',
          layout: 'single',
          blocks: [
            {
              id: 'sleep-sids-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'sids-risk',
                    title: '⚠️ SIDS Risk Factors',
                    content: '**Increased Risk:**\n- Stomach sleeping\n- Soft sleep surfaces\n- Overheating\n- Bed-sharing (especially with smoking, alcohol, drugs)\n- Premature birth\n- Exposure to smoke\n- Late or no prenatal care\n\n**Reduced Risk:**\n- Back sleeping\n- Firm surface\n- Room-sharing\n- Breastfeeding\n- Pacifier use\n- Vaccinations',
                  },
                  {
                    id: 'sids-temp',
                    title: '🌡️ Temperature Control',
                    content: '**Ideal Room Temp:** 68-72°F (20-22°C)\n\n**Signs of Overheating:**\n- Sweating\n- Damp hair\n- Heat rash\n- Rapid breathing\n\n**Dressing Baby:**\n- One layer more than you\'re wearing\n- Sleep sack instead of blanket\n- No hats indoors\n- Feel chest, not hands (hands are normally cool)',
                  },
                  {
                    id: 'sids-warning',
                    title: '🆘 When to Call 911',
                    content: '**Call Immediately If:**\n- Baby stops breathing\n- Baby is unresponsive\n- Baby turns blue or pale\n- Baby has a seizure\n\n**Know Infant CPR:**\nTake a class before baby arrives. It could save your baby\'s life.\n\n**Emergency Number:** Keep posted near phone',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Health & Wellness',
        icon: 'arrow-right',
      },
    },

    // SCENE 6: Health & Wellness
    {
      id: 'scene-health-wellness',
      type: 'exploration',
      description: 'Recognize warning signs and provide care',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #CFFAFE 0%, #A5F3FC 100%)',
      },
      sections: [
        {
          id: 'section-health-intro',
          layout: 'single',
          blocks: [
            {
              id: 'health-intro',
              type: 'hero',
              props: {
                title: 'Module 5: Health & Wellness',
                subtitle: 'You are your baby\'s first line of defense. Knowing when something is wrong and when to seek help is crucial. Let\'s learn to recognize the signs.',
                alignment: 'center',
                backgroundColor: '#CFFAFE',
                textColor: '#164E63',
              },
            },
          ],
        },
        {
          id: 'section-health-signs',
          layout: 'single',
          blocks: [
            {
              id: 'health-signs-tabs',
              type: 'tabs',
              props: {
                style: 'underline',
                position: 'top',
                tabs: [
                  {
                    id: 'tab-normal',
                    label: 'What\'s Normal',
                    icon: 'check-circle',
                    content: '### Normal Newborn Findings\n\n**Breathing:**\n- Irregular pattern (fast, then slow)\n- Brief pauses (up to 10 seconds)\n- Noises while sleeping\n\n**Skin:**\n- Dry, peeling (first weeks)\n- Acne (weeks 3-6)\n- Blotchy coloring\n\n**Body:**\n- Crossed eyes (first 2-3 months)\n- Hiccups (very common!)\n- Sneezing (clears nasal passages)\n- Startle reflex\n\n**Elimination:**\n- Straining with bowel movements\n- Grunting\n- Passing gas frequently',
                  },
                  {
                    id: 'tab-warning',
                    label: 'Warning Signs',
                    icon: 'alert-triangle',
                    content: '### Call Pediatrician If:\n\n**Breathing:**\n- Rapid breathing (>60/min)\n- Retractions (skin pulling between ribs)\n- Grunting with each breath\n- Blue color around lips\n\n**Feeding:**\n- Refusing to eat\n- Vomiting (not just spitting up)\n- Fewer than 6 wet diapers by day 5\n\n**Temperature:**\n- Fever (100.4°F / 38°C or higher)\n- Very low temperature\n\n**Behavior:**\n- Inconsolable crying (>2 hours)\n- Lethargy (hard to wake)\n- No movement when awake',
                  },
                  {
                    id: 'tab-emergency',
                    label: 'Emergencies',
                    icon: 'alert-circle',
                    content: '### Call 911 Immediately:\n\n- **Not breathing** or turning blue\n- **Unresponsive** (can\'t wake)\n- **Seizure** (rhythmic jerking)\n- **Severe injury**\n- **Choking** that doesn\'t resolve\n\n### Choking Rescue:\n**If baby is choking but conscious:**\n1. Support head and neck\n2. Place face down on forearm\n3. 5 back blows between shoulder blades\n4. Turn over, 5 chest thrusts\n5. Repeat until object dislodges\n\n**Take infant CPR class!**',
                  },
                  {
                    id: 'tab-care',
                    label: 'Home Care',
                    icon: 'heart',
                    content: '### Common Issues & Care\n\n**Stuffy Nose:**\n- Saline drops + bulb syringe\n- Humidifier in room\n- Elevate head slightly\n\n**Hiccups:**\n- Normal and harmless\n- Often stop on their own\n- Can offer breast or bottle\n\n**Gas:**\n- Burp frequently during feeds\n- Bicycle legs\n- Tummy massage\n- Gas drops (simethicone)\n\n**Mild Diaper Rash:**\n- Air dry\n- Barrier cream\n- Change frequently',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-health-temp',
          layout: 'two-column',
          blocks: [
            {
              id: 'health-temp-text',
              type: 'text',
              props: {
                content: '## Taking Baby\'s Temperature\n\n### Types of Thermometers:\n\n**Best:** Rectal (most accurate)\n- Lubricate tip\n- Insert 1/2 inch\n- Wait for beep\n\n**Alternative:** Temporal artery (forehead)\n- Swipe across forehead\n- Quick and easy\n\n**Avoid:** Underarm (inaccurate)\n\n### When to Check:\n- Baby feels warm\n- Unusual fussiness\n- Lethargy\n- Poor feeding\n\n### Fever = 100.4°F (38°C) or higher\n**Always call doctor for fever in newborn!**',
                fontSize: 'base',
                textColor: '#164E63',
              },
            },
            {
              id: 'health-temp-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Temperature Taking Demonstration',
                description: 'Learn the correct way to take your baby\'s temperature',
                thumbnail: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=800',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Complete Academy',
        icon: 'award',
      },
    },

    // SCENE 7: Academy Completion
    {
      id: 'scene-academy-completion',
      type: 'summary',
      description: 'Celebrate your achievement',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #059669 0%, #0891B2 100%)',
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
                title: 'Academy Graduate! 🎓',
                subtitle: 'You\'ve completed the Newborn Care Academy. You now have the knowledge and skills to care for your baby with confidence. You\'re not just a parent—you\'re a trained caregiver.',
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
                content: '## Your Training Complete\n\n### 🧷 Diaper Care Mastery\nYou can handle any diaper situation with skill and confidence.\n\n### 🛁 Bathing & Hygiene\nYou know safe bathing techniques and daily care routines.\n\n### 💆 Soothing & Comfort\nYou can calm your crying baby using proven techniques.\n\n### 😴 Sleep & Safety\nYou create safe sleep environments and prevent SIDS.\n\n### 🏥 Health & Wellness\nYou recognize warning signs and know when to seek help.\n\n---\n\n**Remember:** You are your baby\'s expert. Trust your instincts, use your training, and never hesitate to ask for help when needed.',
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
                    id: 'resource-guide',
                    title: '📖 Complete Care Guide',
                    content: 'Downloadable PDF covering all newborn care basics for quick reference.',
                  },
                  {
                    id: 'resource-checklist',
                    title: '✅ Daily Care Checklist',
                    content: 'Printable checklist for daily care tasks and health monitoring.',
                  },
                  {
                    id: 'resource-emergency',
                    title: '🆘 Emergency Contact Card',
                    content: 'Fill-in card with important numbers for caregivers and emergencies.',
                  },
                ],
              },
            },
            {
              id: 'completion-next',
              type: 'text',
              props: {
                content: '## Continue Learning\n\n**Recommended Next:**\n\n1. **Baby\'s First Week**\n   Day-by-day guidance\n\n2. **Postpartum Nutrition**\n   Nourish yourself\n\n3. **Partner Support**\n   Build your team',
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
    requiredScenes: ['scene-academy-welcome', 'scene-diaper-care', 'scene-bathing-hygiene', 'scene-soothing-comfort', 'scene-sleep-safety', 'scene-health-wellness'],
    minimumProgress: 85,
    requireAllReflections: false,
    certificate: {
      title: 'Newborn Care Academy Graduate',
      description: 'Successfully completed comprehensive training in all aspects of newborn care.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'beginner',
    duration: '70-85 minutes',
    category: 'newborn-care',
    tags: ['newborn-care', 'training', 'safety', 'soothing', 'bathing', 'diaper-care', 'health'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default newbornCareAcademyCourse;

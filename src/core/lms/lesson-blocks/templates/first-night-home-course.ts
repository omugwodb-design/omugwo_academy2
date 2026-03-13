/**
 * Course 1: The First Night Home - An Immersive Journey
 * A cinematic, story-driven course that simulates the experience of bringing baby home for the first time
 * Features: Real-time decision making, branching scenarios, emotional storytelling
 */

import { InteractiveLesson } from '../scene-types';

export const firstNightHomeCourse: InteractiveLesson = {
  id: 'course-first-night-home',
  title: 'The First Night Home: A New Parent\'s Journey',
  description: 'Experience the emotional and practical journey of your first night with your newborn. Make real decisions, learn essential skills, and build confidence for the days ahead.',
  theme: {
    primaryColor: '#4F46E5',
    secondaryColor: '#EC4899',
    backgroundColor: '#0F172A',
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
    // SCENE 1: The Arrival - Welcome Home
    {
      id: 'scene-arrival',
      type: 'welcome',
      description: 'The moment you\'ve been waiting for - arriving home with your newborn',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(15, 23, 42, 0.7)',
      },
      sections: [
        {
          id: 'section-hero',
          layout: 'full',
          blocks: [
            {
              id: 'hero-arrival',
              type: 'hero',
              props: {
                image: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
                title: 'Welcome Home',
                subtitle: 'The car ride felt like an eternity. Now, standing at your doorstep with your precious newborn, a wave of emotions washes over you. Excitement, fear, joy, and uncertainty all mingle together. This is the moment your new life begins.',
                alignment: 'center',
                overlayOpacity: 0.6,
                overlayColor: '#0F172A',
                showBadge: true,
                badgeText: 'Your Journey Begins',
                badgeIcon: 'home',
              },
            },
          ],
        },
        {
          id: 'section-intro',
          layout: 'two-column',
          blocks: [
            {
              id: 'intro-text',
              type: 'text',
              props: {
                content: '## What You\'ll Experience Tonight\n\nYour first night home is a blend of beautiful moments and practical challenges. This immersive course will guide you through:\n\n- **Emotional Preparation**: Understanding and managing the overwhelming feelings\n- **Practical Setup**: Ensuring your space is ready for your newborn\n- **Feeding Fundamentals**: Your first night-time feeding sessions\n- **Sleep Strategies**: Creating safe sleep environments\n- **Partner Support**: Working together as a team\n\nTake a deep breath. You\'re not alone on this journey.',
                fontSize: 'lg',
                textColor: '#F8FAFC',
              },
            },
            {
              id: 'intro-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'A Message from Dr. Megor',
                description: 'Watch this heartfelt message from our founder about embracing your first night home.',
                thumbnail: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=800',
                autoplay: false,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Begin Your Journey',
        icon: 'arrow-right',
      },
    },

    // SCENE 2: The Nursery - Your Safe Haven
    {
      id: 'scene-nursery',
      type: 'exploration',
      description: 'Explore your nursery setup and learn essential safety guidelines',
      background: {
        type: 'color',
        value: '#1E293B',
      },
      sections: [
        {
          id: 'section-nursery-intro',
          layout: 'full',
          blocks: [
            {
              id: 'nursery-hero',
              type: 'hero',
              props: {
                title: 'Your Safe Haven',
                subtitle: 'The nursery you\'ve carefully prepared is now ready for its precious occupant. Let\'s ensure every detail is perfect for your baby\'s safety and comfort.',
                alignment: 'left',
                backgroundColor: '#1E293B',
                textColor: '#F8FAFC',
              },
            },
          ],
        },
        {
          id: 'section-nursery-hotspot',
          layout: 'full',
          blocks: [
            {
              id: 'nursery-exploration',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-crib',
                    x: 35,
                    y: 45,
                    label: 'Safe Sleep Crib',
                    content: '### Crib Safety Checklist\n\n✅ **Mattress Fit**: Firm, tight-fitting mattress with no gaps\n✅ **No Soft Items**: Remove pillows, blankets, and toys\n✅ **Slats**: No more than 2-3/8 inches apart\n✅ **Corner Posts**: No higher than 1/16 inch\n\n**Remember**: A bare crib is a safe crib. Use a fitted sheet only.',
                    icon: 'bed',
                    color: '#10B981',
                  },
                  {
                    id: 'hotspot-monitor',
                    x: 75,
                    y: 30,
                    label: 'Baby Monitor',
                    content: '### Monitor Setup\n\nPlace the camera 6-10 feet from the crib for optimal view. Ensure cords are:\n- At least 3 feet away from the crib\n- Secured to the wall\n- Out of baby\'s reach\n\n**Pro Tip**: Choose a monitor with temperature display to maintain 68-72°F.',
                    icon: 'video',
                    color: '#3B82F6',
                  },
                  {
                    id: 'hotspot-changing',
                    x: 60,
                    y: 70,
                    label: 'Changing Station',
                    content: '### Changing Table Safety\n\n**Essential Setup:**\n- Safety strap always buckled\n- Supplies within arm\'s reach\n- Never leave baby unattended\n- Pad with raised edges (4 inches)\n\n**Organization Tip**: Use drawer dividers for diapers, wipes, and creams.',
                    icon: 'refresh-cw',
                    color: '#8B5CF6',
                  },
                  {
                    id: 'hotspot-light',
                    x: 20,
                    y: 25,
                    label: 'Lighting',
                    content: '### Night Lighting\n\nInstall dim, warm lights (2700K-3000K) for night feeds:\n- Red light preserves night vision\n- Avoid blue light (disrupts sleep)\n- Dimmer switch for gradual adjustment\n\n**Sleep Science**: Melatonin production requires darkness.',
                    icon: 'lightbulb',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-temp',
                    x: 85,
                    y: 50,
                    label: 'Temperature Control',
                    content: '### Ideal Room Conditions\n\n**Temperature**: 68-72°F (20-22°C)\n**Humidity**: 40-60%\n\nUse a digital thermometer and hygrometer. Signs of overheating:\n- Sweating\n- Damp hair\n- Rapid breathing\n- Red ears\n\n**Warning**: Overheating increases SIDS risk.',
                    icon: 'thermometer',
                    color: '#EF4444',
                  },
                ],
                showProgress: true,
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-safety-reflection',
          layout: 'full',
          blocks: [
            {
              id: 'safety-reflection',
              type: 'reflection',
              props: {
                prompt: 'Take a moment to reflect on your nursery setup. What safety features are you most confident about? What areas might need adjustment?',
                placeholder: 'Share your thoughts about your nursery preparation...',
                backgroundColor: '#374151',
                textColor: '#F8FAFC',
                required: true,
                minLength: 50,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Feeding',
        icon: 'arrow-right',
      },
    },

    // SCENE 3: First Feeding - The Bonding Moment
    {
      id: 'scene-feeding',
      type: 'scenario',
      description: 'Navigate your first night-time feeding with confidence',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
      },
      sections: [
        {
          id: 'section-feeding-intro',
          layout: 'full',
          blocks: [
            {
              id: 'feeding-title',
              type: 'text',
              props: {
                content: '# The Midnight Feeding\n\n### 2:47 AM - Your First Night\n\nA soft cry breaks the silence. Your heart races as you realize: *It\'s time for the first feeding at home.*\n\nThis moment is about more than nutrition. It\'s about bonding, learning, and trusting your instincts.',
                fontSize: 'xl',
                textColor: '#FFFFFF',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-feeding-scenario',
          layout: 'full',
          blocks: [
            {
              id: 'feeding-decision',
              type: 'scenario',
              props: {
                title: 'Your First Feeding Decision',
                context: 'Your baby is crying. It\'s 2:47 AM. You\'re exhausted but determined. You have three options for how to approach this first feeding. What do you choose?',
                image: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=800',
                choices: [
                  {
                    id: 'choice-breastfeed',
                    label: 'Attempt Breastfeeding',
                    description: 'Trust your instincts and try breastfeeding, even though you\'re still learning',
                    icon: 'heart',
                    outcome: {
                      title: 'A Beautiful Beginning',
                      content: 'You gently lift your baby, supporting the head. As you try different positions, your baby roots and finds their way. It\'s not perfect, but it\'s your moment. **Key Learning**: Patience and skin-to-skin contact help establish latch.',
                      nextScene: 'scene-breastfeeding-tips',
                      points: 100,
                    },
                  },
                  {
                    id: 'choice-bottle',
                    label: 'Use Bottle Feeding',
                    description: 'Opt for expressed milk or formula with bottle feeding',
                    icon: 'droplet',
                    outcome: {
                      title: 'Nourishing with Love',
                      content: 'You warm the bottle to body temperature, test it on your wrist. As you cradle your baby, their tiny hands grasp the bottle. **Key Learning**: Paced feeding prevents overfeeding - watch for cues of fullness.',
                      nextScene: 'scene-bottle-tips',
                      points: 100,
                    },
                  },
                  {
                    id: 'choice-partner',
                    label: 'Wake Your Partner',
                    description: 'Share this moment and feeding responsibility with your partner',
                    icon: 'users',
                    outcome: {
                      title: 'Teamwork in Action',
                      content: 'Your partner wakes with a smile. Together, you navigate this first feeding. One of you handles the baby while the other prepares supplies. **Key Learning**: Shared responsibility strengthens bonds and reduces stress.',
                      nextScene: 'scene-partner-support',
                      points: 150,
                    },
                  },
                ],
                allowBacktracking: true,
                showProgress: true,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue Learning',
        icon: 'arrow-right',
      },
    },

    // SCENE 4: Breastfeeding Deep Dive
    {
      id: 'scene-breastfeeding-tips',
      type: 'concept',
      description: 'Master the art of breastfeeding with expert guidance',
      background: {
        type: 'color',
        value: '#FDF2F8',
      },
      sections: [
        {
          id: 'section-bf-intro',
          layout: 'full',
          blocks: [
            {
              id: 'bf-hero',
              type: 'hero',
              props: {
                title: 'The Art of Breastfeeding',
                subtitle: 'Every feeding is a learning opportunity. Let\'s explore the techniques that will make your journey smoother.',
                alignment: 'center',
                backgroundColor: '#FDF2F8',
                textColor: '#831843',
              },
            },
          ],
        },
        {
          id: 'section-bf-positions',
          layout: 'full',
          blocks: [
            {
              id: 'bf-positions',
              type: 'tabs',
              props: {
                style: 'pills',
                position: 'top',
                tabs: [
                  {
                    id: 'tab-cradle',
                    label: 'Cradle Hold',
                    content: '### Classic Cradle Hold\n\n**Best For**: Full-term babies, established nursing\n\n**Steps:**\n1. Baby across your lap, tummy-to-tummy\n2. Head in the crook of your elbow\n3. Support baby\'s bottom with your hand\n4. Use nursing pillow for height adjustment\n\n**Pro Tip**: This position allows you to see baby\'s face and read feeding cues.',
                    icon: 'baby',
                  },
                  {
                    id: 'tab-football',
                    label: 'Football Hold',
                    content: '### Football (Clutch) Hold\n\n**Best For**: C-section recovery, large breasts, twins\n\n**Steps:**\n1. Baby tucked under your arm like a football\n2. Head at breast level, supported by your hand\n3. Body along your side, legs behind you\n4. Pillow under baby for support\n\n**Pro Tip**: Keeps pressure off C-section incision.',
                    icon: 'award',
                  },
                  {
                    id: 'tab-side',
                    label: 'Side-Lying',
                    content: '### Side-Lying Position\n\n**Best For**: Night feeds, tired mothers, C-section recovery\n\n**Steps:**\n1. Lie on your side, pillow under head\n2. Baby on their side, facing you\n3. Mouth aligned with nipple\n4. Support baby\'s back with rolled blanket\n\n**Safety**: Clear your bed of pillows and blankets near baby.',
                    icon: 'moon',
                  },
                  {
                    id: 'tab-laid',
                    label: 'Laid-Back',
                    content: '### Laid-Back (Biological Nurturing)\n\n**Best For**: Newborns, natural reflexes, relaxation\n\n**Steps:**\n1. Recline comfortably (45-degree angle)\n2. Baby tummy-down on your chest\n3. Let baby crawl to breast naturally\n4. Support, don\'t direct\n\n**Benefits**: Triggers primitive reflexes, promotes self-attachment.',
                    icon: 'sun',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-bf-process',
          layout: 'full',
          blocks: [
            {
              id: 'bf-process',
              type: 'process',
              props: {
                title: 'The Perfect Latch: Step-by-Step',
                steps: [
                  {
                    id: 'step-1',
                    title: 'Create a Comfortable Position',
                    description: 'Support your back with pillows. Bring baby to breast level, not breast to baby.',
                    icon: '1',
                  },
                  {
                    id: 'step-2',
                    title: 'Stimulate Rooting Reflex',
                    description: 'Gently stroke baby\'s cheek or lips with your nipple. Wait for mouth to open wide.',
                    icon: '2',
                  },
                  {
                    id: 'step-3',
                    title: 'Aim for Asymmetric Latch',
                    description: 'Nipple aimed at roof of mouth. More areola visible above nipple than below.',
                    icon: '3',
                  },
                  {
                    id: 'step-4',
                    title: 'Bring Baby Close',
                    description: 'Quickly bring baby to breast when mouth is wide. Chin should touch breast first.',
                    icon: '4',
                  },
                  {
                    id: 'step-5',
                    title: 'Check for Signs of Success',
                    description: 'Rounded cheeks, audible swallowing, no pain. Baby\'s lips should flange outward.',
                    icon: '5',
                  },
                  {
                    id: 'step-6',
                    title: 'Break and Retry if Needed',
                    description: 'Insert finger in corner of mouth to break suction. Adjust and try again if painful.',
                    icon: '6',
                  },
                ],
                layout: 'horizontal',
                showProgress: true,
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-bf-audio',
          layout: 'two-column',
          blocks: [
            {
              id: 'bf-audio',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Guided Relaxation for Feeding',
                description: 'A calming audio guide to help you relax during feeding sessions',
                duration: '5:30',
                transcript: '[Transcript] Welcome to this guided relaxation. Find a comfortable position. Take a deep breath in... and out. Release any tension in your shoulders. You are providing the perfect nourishment for your baby...',
              },
            },
            {
              id: 'bf-tips',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'item-1',
                    title: 'Signs of Good Feeding',
                    content: '✅ Audible swallowing\n✅ Rounded cheeks during sucking\n✅ Baby seems satisfied after feeding\n✅ 6+ wet diapers per day\n✅ Yellow seedy stools by day 5',
                  },
                  {
                    id: 'item-2',
                    title: 'Common Challenges',
                    content: '• **Sore nipples**: Check latch, try different positions\n• **Engorgement**: Frequent feeding, cold compresses\n• **Low supply**: Feed on demand, stay hydrated\n• **Plugged ducts**: Massage, warm compress, vary positions',
                  },
                  {
                    id: 'item-3',
                    title: 'When to Seek Help',
                    content: 'Contact a lactation consultant if:\n- Pain persists beyond initial latch\n- Baby not gaining weight\n- Fewer than 6 wet diapers by day 5\n- Baby seems constantly hungry\n- You see blood in baby\'s stool',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Sleep',
        icon: 'arrow-right',
      },
    },

    // SCENE 5: Safe Sleep Practices
    {
      id: 'scene-sleep',
      type: 'concept',
      description: 'Create a safe sleep environment and understand SIDS prevention',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(30, 58, 138, 0.85)',
      },
      sections: [
        {
          id: 'section-sleep-intro',
          layout: 'full',
          blocks: [
            {
              id: 'sleep-hero',
              type: 'hero',
              props: {
                title: 'Safe Sleep: Your Peace of Mind',
                subtitle: 'Understanding safe sleep practices isn\'t just about following rules—it\'s about creating an environment where your baby can rest safely and you can sleep peacefully.',
                alignment: 'center',
                overlayOpacity: 0.7,
              },
            },
          ],
        },
        {
          id: 'section-sleep-flipcards',
          layout: 'full',
          blocks: [
            {
              id: 'sleep-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-back',
                    frontContent: 'Back to Sleep',
                    frontImage: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Always Place Baby on Back\n\n**Why It Matters:**\n- Reduces SIDS risk by 50%\n- Keeps airways clear\n- Prevents overheating\n\n**For Tummy Time:** Only during supervised, awake periods.',
                    color: '#3B82F6',
                  },
                  {
                    id: 'card-firm',
                    frontContent: 'Firm Surface',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Use a Firm, Flat Surface\n\n**Safe Options:**\n- Safety-approved crib mattress\n- Firm bassinet pad\n- Portable crib with firm insert\n\n**Avoid:** Soft mattresses, sofas, adult beds, waterbeds.',
                    color: '#10B981',
                  },
                  {
                    id: 'card-clear',
                    frontContent: 'Clear Crib',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Keep Crib Bare\n\n**Remove:**\n- Pillows and blankets\n- Stuffed animals\n- Bumper pads\n- Sleep positioners\n\n**Use Only:** Fitted sheet on firm mattress.',
                    color: '#8B5CF6',
                  },
                  {
                    id: 'card-share',
                    frontContent: 'Share Room, Not Bed',
                    frontImage: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Room Sharing Benefits\n\n**Recommendations:**\n- Same room for first 6-12 months\n- Separate sleep surface\n- Reduces SIDS risk by 50%\n\n**Benefits:** Easier feeding, monitoring, bonding.',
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
          id: 'section-sleep-simulation',
          layout: 'full',
          blocks: [
            {
              id: 'sleep-simulation',
              type: 'scenario',
              props: {
                title: 'Sleep Scenario: Making the Right Choice',
                context: 'It\'s 3 AM. You\'ve just finished feeding your baby. You\'re exhausted. Your partner suggests bringing the baby into your bed "just for a little while" so you can both rest. What do you do?',
                choices: [
                  {
                    id: 'choice-bed-share',
                    label: 'Bring Baby to Bed',
                    description: 'You\'re so tired, and you\'ll only do it this once',
                    icon: 'bed',
                    outcome: {
                      title: 'Understanding the Risk',
                      content: 'While your exhaustion is valid, bed-sharing increases SIDS risk significantly, especially in the first few months. **Better Choice**: Place baby in their safe sleep space next to your bed. You can still see and touch them, but they\'re protected.',
                      nextScene: null,
                      points: 0,
                    },
                  },
                  {
                    id: 'choice-bassinet',
                    label: 'Use the Bassinet',
                    description: 'Place baby in the bassinet beside your bed',
                    icon: 'check-circle',
                    outcome: {
                      title: 'Safe and Sound',
                      content: 'Excellent choice! Room-sharing without bed-sharing reduces SIDS risk by 50% while keeping baby close for feeding and monitoring. You can rest peacefully knowing your baby is safe.',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-partner',
                    label: 'Have Partner Watch Baby',
                    description: 'Your partner stays awake with baby while you rest',
                    icon: 'users',
                    outcome: {
                      title: 'Teamwork Solution',
                      content: 'Smart thinking! Having your partner keep baby safe in a crib or bassinet while you get some rest is a great solution. Remember: Safe sleep practices apply even when you\'re not directly supervising.',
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
        label: 'Continue to Self-Care',
        icon: 'arrow-right',
      },
    },

    // SCENE 6: Mother's Recovery
    {
      id: 'scene-recovery',
      type: 'exploration',
      description: 'Focus on your physical and emotional recovery',
      background: {
        type: 'gradient',
        value: 'linear-gradient(to right, #FDF2F8, #FCE7F3)',
      },
      sections: [
        {
          id: 'section-recovery-intro',
          layout: 'full',
          blocks: [
            {
              id: 'recovery-hero',
              type: 'hero',
              props: {
                title: 'Your Recovery Matters',
                subtitle: 'In the whirlwind of caring for your newborn, don\'t forget: You are a patient too. Your body has accomplished something extraordinary, and it needs time and care to heal.',
                alignment: 'center',
                backgroundColor: '#FDF2F8',
                textColor: '#831843',
              },
            },
          ],
        },
        {
          id: 'section-recovery-timeline',
          layout: 'full',
          blocks: [
            {
              id: 'recovery-timeline',
              type: 'process',
              props: {
                title: 'Your Recovery Timeline',
                steps: [
                  {
                    id: 'day-1',
                    title: 'Day 1: Immediate Recovery',
                    description: 'Rest is paramount. Accept help. Focus on bonding with baby. Manage pain with prescribed medications. Begin gentle movement.',
                    icon: '1',
                  },
                  {
                    id: 'week-1',
                    title: 'Week 1: Initial Healing',
                    description: 'Lochia (vaginal discharge) is normal. Ice packs help perineal healing. Stay hydrated for breastfeeding. Watch for signs of infection.',
                    icon: '7',
                  },
                  {
                    id: 'week-2',
                    title: 'Week 2: Building Strength',
                    description: 'Gradually increase activity. Begin light walking. Continue pelvic floor exercises. Prioritize nutrition for healing and milk production.',
                    icon: '14',
                  },
                  {
                    id: 'week-4',
                    title: 'Week 4: Significant Progress',
                    description: 'Most physical healing complete for vaginal birth. C-section recovery continues. Discuss birth control options. Begin gentle core exercises.',
                    icon: '28',
                  },
                  {
                    id: 'week-6',
                    title: 'Week 6: Postpartum Checkup',
                    description: 'Comprehensive evaluation with healthcare provider. Discuss recovery progress. Address any concerns. Clearance for normal activities.',
                    icon: '42',
                  },
                ],
                layout: 'vertical',
                showProgress: true,
              },
            },
          ],
        },
        {
          id: 'section-recovery-warning',
          layout: 'full',
          blocks: [
            {
              id: 'recovery-warning-signs',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'warning-physical',
                    title: '⚠️ Physical Warning Signs',
                    content: 'Seek immediate medical attention for:\n\n- Heavy bleeding (soaking pad in 1 hour)\n- Large blood clots (egg-sized or larger)\n- Severe headache that won\'t go away\n- Fever over 100.4°F (38°C)\n- Red, painful, swollen legs\n- Chest pain or shortness of breath\n- Incision redness, discharge, or opening',
                  },
                  {
                    id: 'warning-emotional',
                    title: '💔 Emotional Warning Signs',
                    content: 'Contact your healthcare provider if you experience:\n\n- Persistent sadness beyond 2 weeks\n- Difficulty bonding with baby\n- Intense irritability or anger\n- Extreme anxiety or panic attacks\n- Thoughts of harming yourself or baby\n- Inability to sleep even when baby sleeps\n\n**These are treatable conditions. You are not alone.**',
                  },
                  {
                    id: 'warning-breast',
                    title: '🤱 Breast Health Concerns',
                    content: 'Watch for:\n\n- Red, hot, painful area on breast\n- Flu-like symptoms with breast pain\n- Cracked, bleeding nipples\n- White patches in baby\'s mouth\n\n**Early treatment prevents complications.**',
                  },
                ],
                allowMultipleOpen: true,
              },
            },
          ],
        },
        {
          id: 'section-recovery-reflection',
          layout: 'full',
          blocks: [
            {
              id: 'recovery-reflection',
              type: 'reflection',
              props: {
                prompt: 'How are you feeling physically and emotionally? What support do you have for your recovery? What concerns do you want to discuss with your healthcare provider?',
                placeholder: 'Take this moment to check in with yourself...',
                required: true,
                minLength: 100,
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

    // SCENE 7: Course Completion
    {
      id: 'scene-completion',
      type: 'summary',
      description: 'Celebrate your achievement and plan your next steps',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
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
                title: 'You Did It! 🎉',
                subtitle: 'You\'ve completed "The First Night Home" journey. You\'re now equipped with knowledge, confidence, and practical skills for your parenting adventure.',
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
                content: '## What You\'ve Learned\n\n### 🏠 Nursery Safety\nYou can create and maintain a safe sleep environment, understanding every detail from crib setup to temperature control.\n\n### 🍼 Feeding Fundamentals\nYou\'ve explored breastfeeding positions, bottle-feeding techniques, and the importance of partner support.\n\n### 😴 Safe Sleep Practices\nYou understand SIDS prevention and can make informed decisions about your baby\'s sleep environment.\n\n### 💪 Recovery Awareness\nYou know what to expect during your recovery and can identify warning signs that need medical attention.\n\n---\n\n**Remember**: Every parent\'s journey is unique. Trust your instincts, seek support when needed, and celebrate every small victory.',
                fontSize: 'lg',
                textColor: '#FFFFFF',
              },
            },
          ],
        },
        {
          id: 'section-completion-next',
          layout: 'two-column',
          blocks: [
            {
              id: 'completion-next-steps',
              type: 'text',
              props: {
                content: '## Recommended Next Steps\n\n1. **Practice**: Try the breastfeeding positions with your baby\n2. **Prepare**: Review your nursery setup with the safety checklist\n3. **Connect**: Share what you\'ve learned with your partner\n4. **Continue**: Enroll in our next course: "The 40-Day Recovery"',
                fontSize: 'base',
                textColor: '#FFFFFF',
              },
            },
            {
              id: 'completion-resources',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'resource-1',
                    title: '📄 Download: First Night Checklist',
                    content: 'A comprehensive checklist for your first night home, including nursery setup, feeding supplies, and emergency contacts.',
                  },
                  {
                    id: 'resource-2',
                    title: '🎥 Video: Common Newborn Questions',
                    content: 'Dr. Megor answers the most common questions new parents have about their first week home.',
                  },
                  {
                    id: 'resource-3',
                    title: '📱 App: Feeding & Diaper Tracker',
                    content: 'Download our recommended app for tracking feeds, diapers, and sleep patterns.',
                  },
                ],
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
                label: 'Continue Your Learning Journey',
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
    requiredScenes: ['scene-arrival', 'scene-nursery', 'scene-feeding', 'scene-sleep'],
    minimumProgress: 80,
    requireAllReflections: true,
    certificate: {
      title: 'First Night Home Mastery',
      description: 'Successfully completed the immersive journey of bringing baby home for the first time.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'beginner',
    duration: '45-60 minutes',
    category: 'newborn-care',
    tags: ['first-night', 'newborn', 'safety', 'feeding', 'sleep', 'recovery'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default firstNightHomeCourse;

import {
  LessonTemplate,
  createScene,
  DEFAULT_TEMPLATE_SETTINGS,
} from './template-types';
import { SceneSection } from './scene-types';

function createBlock(
  id: string,
  type: string,
  props: Record<string, any>
): { id: string; type: string; props: Record<string, any> } {
  return { id, type, props };
}

function createSection(
  id: string,
  title?: string,
  blocks: any[] = []
): SceneSection {
  return { id, title, blocks };
}

export const firstNightHomeTemplate: LessonTemplate = {
  metadata: {
    id: 'first-night-home',
    name: 'The First Night Home: A New Parent’s Journey',
    description: 'An immersive, interactive story guiding new parents through their first night at home with a newborn.',
    longDescription: 'This demo course feels like an interactive story. It demonstrates scene storytelling, animated transitions, branching narrative, interactive hotspots, multimedia storytelling, and emotional engagement.',
    category: 'narrative',
    difficulty: 'beginner',
    tags: ['parenting', 'storytelling', 'simulation', 'interactive', 'immersive'],
    components: ['hero', 'scenario', 'hotspot', 'process', 'tabs', 'reflection', 'audio'],
    estimatedTime: 15,
    sceneCount: 7,
    hasBranching: true,
    hasAssessment: false,
    hasGamification: false,
    isInteractive: true,
    thumbnail: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&h=600&fit=crop',
    featured: true,
    new: true,
    ratings: { average: 4.9, count: 42 },
    usageCount: 850,
  },
  content: {
    title: 'The First Night Home: A New Parent’s Journey',
    description: 'An immersive learning journey.',
    theme: 'storytelling',
    settings: {
      ...DEFAULT_TEMPLATE_SETTINGS,
      navigationMode: 'linear',
      showProgress: true,
    },
    scenes: [
      // Scene 1: Arrival Home
      createScene('arrival-home', 'Arrival Home', {
        type: 'welcome',
        background: {
          type: 'image',
          image: {
            src: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1920&h=1080&fit=crop',
            position: 'cover',
            opacity: 0.8,
          },
          overlay: {
            color: '#000000',
            opacity: 0.4,
          },
        },
        transition: 'zoom',
        sections: [
          createSection('arrival-section', 'Welcome', [
            createBlock('arrival-hero', 'hero', {
              title: 'Your first night home with your baby has arrived.',
              subtitle: 'Everything feels new, exciting, and maybe a little overwhelming.',
              backgroundImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1920&h=1080&fit=crop',
              overlayOpacity: 0.5,
              height: 'fullscreen',
              textColor: 'light',
              align: 'center',
            }),
            createBlock('arrival-audio', 'audio', {
              audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // placeholder
              title: 'Introduction',
              description: 'Listen to a gentle introduction to your first night.',
              autoPlay: false,
            }),
            createBlock('arrival-continue', 'button', {
              label: 'Begin the Journey',
              style: 'primary',
              size: 'large',
              action: 'next_scene',
              align: 'center',
            }),
          ]),
        ],
      }),

      // Scene 2: Baby's First Cry
      createScene('first-cry', 'Baby’s First Cry', {
        type: 'scenario',
        background: {
          type: 'color',
          color: '#1e1b4b', // dark night theme
        },
        transition: 'fade',
        sections: [
          createSection('cry-section', 'The First Challenge', [
            createBlock('cry-scenario', 'scenario', {
              title: 'It\'s 2:17 AM.',
              scenario: {
                id: 'start',
                content: 'Your baby begins to cry. You feel tired and unsure what to do first. What is your first instinct?',
                choices: [
                  { label: 'Check diaper', nextId: 'diaper' },
                  { label: 'Offer feeding', nextId: 'feed' },
                  { label: 'Pick baby up and soothe', nextId: 'soothe' },
                ]
              },
              nodes: [
                {
                  id: 'diaper',
                  content: 'You check the diaper. It\'s dry! Babies often cry for other reasons. Checking the diaper is a great first step, but it might be time to try something else.',
                  choices: [
                    { label: 'Offer feeding', nextId: 'feed' },
                    { label: 'Pick baby up and soothe', nextId: 'soothe' },
                  ]
                },
                {
                  id: 'feed',
                  content: 'You offer a feeding. The baby latches eagerly. Hunger is a very common reason for waking in the night.',
                  choices: []
                },
                {
                  id: 'soothe',
                  content: 'You pick up the baby, rocking them gently. They calm down slightly but continue to fuss. They might need something more specific.',
                  choices: [
                    { label: 'Check diaper', nextId: 'diaper' },
                    { label: 'Offer feeding', nextId: 'feed' },
                  ]
                }
              ],
              completionRequired: true,
            }),
          ]),
        ],
      }),

      // Scene 3: Understanding Your Baby
      createScene('understanding-baby', 'Understanding Your Baby', {
        type: 'exploration',
        background: {
          type: 'color',
          color: '#f8fafc',
        },
        transition: 'slide-up',
        sections: [
          createSection('hotspot-section', 'Baby Cues', [
            createBlock('cues-intro', 'text', {
              text: '### Understanding Baby Cues\nClick on the hotspots to learn what your baby might be trying to tell you.',
            }),
            createBlock('cues-hotspot', 'hotspot', {
              image: 'https://images.unsplash.com/photo-1555252834-601e3e7f4158?w=800&h=600&fit=crop',
              hotspots: [
                { x: 30, y: 30, label: 'Hunger Cues', content: 'Hunger cues include rooting, sucking motions, and restlessness. Don\'t wait for crying to feed!' },
                { x: 60, y: 40, label: 'Sleep Cues', content: 'Yawning, rubbing eyes, and looking away are signs your baby is tired and needs sleep.' },
                { x: 50, y: 70, label: 'Comfort Cues', content: 'If the baby is generally fussy, they might need a diaper change, be too hot or cold, or just want to be held.' },
                { x: 40, y: 60, label: 'Gas Discomfort', content: 'Pulling legs to the chest or squirming can indicate gas. Try burping them or doing bicycle legs.' },
              ],
              hotspotStyle: 'pulse',
              completionRequired: true,
            }),
          ]),
        ],
      }),

      // Scene 4: Feeding Time
      createScene('feeding-time', 'Feeding Time', {
        type: 'concept',
        background: {
          type: 'color',
          color: '#ffffff',
        },
        transition: 'slide-up',
        sections: [
          createSection('feeding-section', 'Feeding Steps', [
            createBlock('feeding-intro', 'heading', {
              level: 2,
              text: 'Guided Feeding Steps',
            }),
            createBlock('feeding-process', 'process', {
              style: 'numbered',
              allowNavigation: true,
              completionRequired: true,
              steps: [
                { title: 'Position baby', description: 'Hold your baby close, tummy to tummy, in a comfortable position for both of you.', icon: '1' },
                { title: 'Support baby’s head', description: 'Ensure their head, neck, and spine are aligned. Support their back and shoulders.', icon: '2' },
                { title: 'Encourage latch', description: 'Wait for a wide open mouth before bringing the baby to the breast or bottle.', icon: '3' },
                { title: 'Observe feeding cues', description: 'Watch for active sucking and swallowing. Pause if they show signs of needing a break or a burp.', icon: '4' },
              ],
            }),
          ]),
        ],
      }),

      // Scene 5: When Baby Won't Sleep
      createScene('wont-sleep', 'When Baby Won’t Sleep', {
        type: 'concept',
        background: {
          type: 'color',
          color: '#f0fdf4',
        },
        transition: 'slide-up',
        sections: [
          createSection('sleep-section', 'Calming Techniques', [
            createBlock('sleep-intro', 'heading', {
              level: 2,
              text: 'Calming Techniques',
            }),
            createBlock('sleep-tabs', 'tabs', {
              orientation: 'horizontal',
              style: 'enclosed',
              tabs: [
                { label: 'Swaddling', content: 'Swaddling mimics the womb and prevents the startle reflex from waking them. **Quick Tip:** Ensure the hips can move freely.' },
                { label: 'White Noise', content: 'White noise provides a comforting, constant sound that blocks out sudden noises. **Quick Tip:** Keep it continuous and not too loud.' },
                { label: 'Rocking', content: 'Gentle, rhythmic motion is very soothing. **Quick Tip:** Try a rocking chair or just swaying while standing.' },
                { label: 'Feeding', content: 'Sometimes they just need a little top-up or the comfort of sucking. **Quick Tip:** Offer a pacifier if they are fed but still want to suck.' },
              ],
            }),
          ]),
        ],
      }),

      // Scene 6: Asking for Help
      createScene('asking-help', 'Asking for Help', {
        type: 'scenario',
        background: {
          type: 'image',
          image: {
            src: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=1920&h=1080&fit=crop',
            position: 'cover',
            opacity: 0.3,
          },
        },
        transition: 'fade',
        sections: [
          createSection('help-section', 'Partner Communication', [
            createBlock('help-scenario', 'scenario', {
              title: 'Morning Light',
              scenario: {
                id: 'start',
                content: 'You feel exhausted after a long night. Your partner asks how they can help.',
                choices: [
                  { label: 'Say everything is fine', nextId: 'fine' },
                  { label: 'Ask them to help with feeding', nextId: 'feeding' },
                  { label: 'Ask them to watch the baby while you sleep', nextId: 'sleep' },
                ]
              },
              nodes: [
                {
                  id: 'fine',
                  content: 'While it\'s tempting to try and do it all, open communication supports recovery and partnership. Try asking for what you really need.',
                  choices: [
                    { label: 'Ask them to help with feeding', nextId: 'feeding' },
                    { label: 'Ask them to watch the baby while you sleep', nextId: 'sleep' },
                  ]
                },
                {
                  id: 'feeding',
                  content: 'Great choice! If bottle feeding, they can take over. If breastfeeding, they can handle the diaper change and burping.',
                  choices: []
                },
                {
                  id: 'sleep',
                  content: 'Excellent! Prioritizing your rest is crucial for your well-being and your ability to care for the baby.',
                  choices: []
                }
              ],
              completionRequired: true,
            }),
          ]),
        ],
      }),

      // Scene 7: Reflection and Completion
      createScene('reflection', 'Reflection and Completion', {
        type: 'summary',
        background: {
          type: 'gradient',
          gradient: {
            type: 'linear',
            angle: 180,
            colors: ['#fdf4ff', '#dcfce7'],
          },
        },
        transition: 'zoom',
        sections: [
          createSection('reflection-section', 'Looking Back', [
            createBlock('reflect-prompt', 'reflection', {
              title: 'Your Reflection',
              instructions: 'What part of the first night with your baby do you feel most confident about now?',
              placeholder: 'Type your reflection here...',
            }),
            createBlock('final-message', 'callout', {
              type: 'success',
              title: 'You are doing great!',
              text: 'Every parent’s journey is unique. You are learning and growing every day.',
            }),
            createBlock('next-steps-grid', 'grid', {
              columns: 3,
              gap: 4,
            }),
            // These would ideally be inside the grid, but the builder handles it via layout. We'll just stack them for simplicity in the template.
            createBlock('download-guide', 'button', {
              label: 'Download Parent Guide',
              style: 'outline',
              size: 'medium',
            }),
            createBlock('join-community', 'button', {
              label: 'Join Community Discussion',
              style: 'outline',
              size: 'medium',
            }),
            createBlock('finish-course', 'button', {
              label: 'Continue to Next Module',
              style: 'primary',
              size: 'large',
              action: 'complete',
            }),
          ]),
        ],
      }),
    ],
  },
  placeholders: [],
  instructions: [
    'Review the interactions in each scene.',
    'Customize the text and images to fit your specific audience.',
  ],
};
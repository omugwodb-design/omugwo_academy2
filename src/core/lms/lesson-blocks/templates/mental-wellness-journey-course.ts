/**
 * Course 8: Mental Wellness Journey - An Emotional Support Course
 * A compassionate, therapeutic course addressing postpartum mental health
 * Features: Mood tracking, coping strategies, support resources, professional guidance
 */

import { InteractiveLesson } from '../scene-types';

export const mentalWellnessJourneyCourse: InteractiveLesson = {
  id: 'course-mental-wellness',
  title: 'Mental Wellness Journey: Navigating Postpartum Emotions',
  description: 'A compassionate exploration of the emotional landscape of new parenthood. Learn to recognize, understand, and care for your mental health with expert guidance and practical tools.',
  theme: {
    primaryColor: '#6366F1',
    secondaryColor: '#8B5CF6',
    backgroundColor: '#EEF2FF',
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
    // SCENE 1: Understanding Your Emotional Landscape
    {
      id: 'scene-emotional-landscape',
      type: 'welcome',
      description: 'Welcome to your mental wellness journey',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(99, 102, 241, 0.8)',
      },
      sections: [
        {
          id: 'section-landscape-hero',
          layout: 'single',
          blocks: [
            {
              id: 'landscape-hero',
              type: 'hero',
              props: {
                image: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=1920',
                title: 'Your Emotional Landscape',
                subtitle: 'The journey into parenthood is one of the most emotionally intense experiences of life. Joy and fear, love and anxiety, confidence and doubt—all coexist. This course is your guide through this complex terrain.',
                alignment: 'center',
                overlayOpacity: 0.6,
                overlayColor: '#6366F1',
                showBadge: true,
                badgeText: 'You Are Not Alone',
                badgeIcon: 'heart',
              },
            },
          ],
        },
        {
          id: 'section-landscape-spectrum',
          layout: 'single',
          blocks: [
            {
              id: 'landscape-spectrum',
              type: 'process',
              props: {
                title: 'The Emotional Spectrum of New Parenthood',
                steps: [
                  {
                    id: 'emotion-joy',
                    title: 'Joy & Elation',
                    description: 'The overwhelming love, the moments of pure bliss, the pride in what your body created. These moments are real and beautiful.',
                    icon: 'sun',
                  },
                  {
                    id: 'emotion-anxiety',
                    title: 'Anxiety & Worry',
                    description: 'The protective instincts gone into overdrive. "Is baby okay?" "Am I doing this right?" Some worry is normal; constant worry needs attention.',
                    icon: 'alert-circle',
                  },
                  {
                    id: 'emotion-sadness',
                    title: 'Sadness & Grief',
                    description: 'Grief for your old life, your freedom, your identity. Sadness from sleep deprivation, from the difficulty of it all. Valid and real.',
                    icon: 'cloud',
                  },
                  {
                    id: 'emotion-anger',
                    title: 'Anger & Frustration',
                    description: 'At the crying, the sleep deprivation, the lack of help, the unfair expectations. Anger is information, not failure.',
                    icon: 'flame',
                  },
                  {
                    id: 'emotion-overwhelm',
                    title: 'Overwhelm & Doubt',
                    description: 'The feeling that it\'s all too much, that you\'re not cut out for this. The weight of responsibility. You\'re not alone in this.',
                    icon: 'layers',
                  },
                ],
                layout: 'horizontal',
                showProgress: true,
              },
            },
          ],
        },
        {
          id: 'section-landscape-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'landscape-reflection',
              type: 'reflection',
              props: {
                prompt: 'What emotions have you experienced since becoming a parent? Which feel manageable? Which feel overwhelming? What do you wish others understood about your emotional experience?',
                placeholder: 'Share your emotional journey...',
                backgroundColor: '#E0E7FF',
                textColor: '#3730A3',
                required: true,
                minLength: 100,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue',
        icon: 'arrow-right',
      },
    },

    // SCENE 2: Baby Blues vs. Postpartum Conditions
    {
      id: 'scene-baby-blues-conditions',
      type: 'concept',
      description: 'Understanding the difference',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #EEF2FF 0%, #E0E7FF 100%)',
      },
      sections: [
        {
          id: 'section-blues-hero',
          layout: 'single',
          blocks: [
            {
              id: 'blues-hero',
              type: 'hero',
              props: {
                title: 'Baby Blues vs. Postpartum Conditions',
                subtitle: 'Up to 80% of new mothers experience "baby blues." But when does it become something more? Understanding the difference is crucial for getting the right support.',
                alignment: 'center',
                backgroundColor: '#EEF2FF',
                textColor: '#3730A3',
              },
            },
          ],
        },
        {
          id: 'section-blues-comparison',
          layout: 'single',
          blocks: [
            {
              id: 'blues-comparison-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-blues',
                    frontContent: 'Baby Blues',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### What Is It?\n\n**Timing:** Days 3-5 after birth\n**Duration:** Up to 2 weeks\n**Symptoms:**\n- Mood swings\n- Crying spells\n- Anxiety\n- Difficulty sleeping\n- Irritability\n\n**Causes:**\n- Hormone crash\n- Sleep deprivation\n- Emotional adjustment\n\n**Resolution:** Usually resolves on its own with support and rest.',
                    color: '#6366F1',
                  },
                  {
                    id: 'card-ppd',
                    frontContent: 'Postpartum Depression',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### When It\'s More Than Blues\n\n**Timing:** Any time in first year\n**Duration:** Persists beyond 2 weeks\n**Symptoms:**\n- Persistent sadness\n- Hopelessness\n- Difficulty bonding\n- Withdrawal from loved ones\n- Changes in appetite\n- Thoughts of self-harm\n\n**Prevalence:** 1 in 7 mothers\n\n**Treatment:** Therapy, medication, support groups. Very treatable!',
                    color: '#DC2626',
                  },
                  {
                    id: 'card-ppa',
                    frontContent: 'Postpartum Anxiety',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### When Worry Takes Over\n\n**Symptoms:**\n- Constant, racing worry\n- Panic attacks\n- Physical symptoms (dizziness, nausea)\n- Intrusive thoughts\n- Inability to sleep even when baby sleeps\n- Checking baby obsessively\n\n**Prevalence:** 1 in 10 mothers\n\n**Treatment:** Therapy (CBT), medication, mindfulness. Very treatable!',
                    color: '#F59E0B',
                  },
                  {
                    id: 'card-ppp',
                    frontContent: 'Postpartum Psychosis',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Emergency Situation\n\n**Symptoms:**\n- Hallucinations\n- Delusions\n- Severe confusion\n- Paranoia\n- Manic behavior\n- Thoughts of harming baby or self\n\n**Prevalence:** 1-2 per 1,000 mothers\n\n**⚠️ EMERGENCY:** Call 911 or go to ER immediately. This is a medical emergency requiring immediate treatment.',
                    color: '#7C3AED',
                  },
                ],
                layout: 'grid',
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-blues-checklist',
          layout: 'single',
          blocks: [
            {
              id: 'blues-checklist',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'check-depression',
                    title: '📋 Depression Screening Checklist',
                    content: '**Over the past 2 weeks, have you experienced:**\n\n□ Little interest or pleasure in doing things?\n□ Feeling down, depressed, or hopeless?\n□ Trouble falling/staying asleep, or sleeping too much?\n□ Feeling tired or having little energy?\n□ Poor appetite or overeating?\n□ Feeling bad about yourself?\n□ Trouble concentrating?\n□ Moving slowly or being fidgety?\n□ Thoughts of hurting yourself?\n\n**If you checked several items, talk to your healthcare provider.**',
                  },
                  {
                    id: 'check-anxiety',
                    title: '📋 Anxiety Screening Checklist',
                    content: '**Over the past month, have you experienced:**\n\n□ Excessive worry most days?\n□ Difficulty controlling worry?\n□ Restlessness or feeling keyed up?\n□ Being easily fatigued?\n□ Difficulty concentrating?\n□ Irritability?\n□ Muscle tension?\n□ Sleep disturbance?\n\n**If worry is interfering with your life, seek support.**',
                  },
                  {
                    id: 'check-emergency',
                    title: '🆘 Emergency Warning Signs',
                    content: '**Call 911 or go to ER if you experience:**\n\n- Thoughts of suicide or self-harm\n- Thoughts of harming your baby\n- Hallucinations (seeing/hearing things others don\'t)\n- Severe paranoia or delusions\n- Inability to care for yourself or baby\n- Feeling completely detached from reality\n\n**This is not your fault. It\'s a medical emergency. Help is available.**',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue',
        icon: 'arrow-right',
      },
    },

    // SCENE 3: Coping Strategies Toolkit
    {
      id: 'scene-coping-strategies',
      type: 'exploration',
      description: 'Practical tools for emotional wellness',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(139, 92, 246, 0.8)',
      },
      sections: [
        {
          id: 'section-coping-hero',
          layout: 'single',
          blocks: [
            {
              id: 'coping-hero',
              type: 'hero',
              props: {
                title: 'Your Coping Toolkit',
                subtitle: 'While professional support is important for serious conditions, everyone can benefit from coping strategies. These tools can help you navigate the emotional challenges of new parenthood.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-coping-tools',
          layout: 'single',
          blocks: [
            {
              id: 'coping-tools-tabs',
              type: 'tabs',
              props: {
                style: 'pills',
                position: 'left',
                tabs: [
                  {
                    id: 'tab-breathing',
                    label: 'Breathing Techniques',
                    icon: 'wind',
                    content: '### Your Portable Calm\n\n**4-7-8 Breathing:**\n1. Inhale through nose for 4 counts\n2. Hold for 7 counts\n3. Exhale through mouth for 8 counts\n4. Repeat 4 times\n\n**Box Breathing:**\n1. Inhale for 4 counts\n2. Hold for 4 counts\n3. Exhale for 4 counts\n4. Hold for 4 counts\n5. Repeat\n\n**When to Use:**\n- Before feeds if anxious\n- When baby won\'t stop crying\n- When you feel overwhelmed\n- Before sleep\n\n**Why It Works:** Activates parasympathetic nervous system, signaling safety to your body.',
                  },
                  {
                    id: 'tab-grounding',
                    label: 'Grounding Exercises',
                    icon: 'anchor',
                    content: '### 5-4-3-2-1 Technique\n\n**When anxiety or panic rises:**\n\n1. **5 things you can SEE**\n   Look around, name them\n\n2. **4 things you can TOUCH**\n   Feel them consciously\n\n3. **3 things you can HEAR**\n   Listen actively\n\n4. **2 things you can SMELL**\n   Breathe in deeply\n\n5. **1 thing you can TASTE**\n   Notice your mouth\n\n**Why It Works:** Brings you out of your head and into your body, interrupting anxiety loops.',
                  },
                  {
                    id: 'tab-mindfulness',
                    label: 'Mindfulness Moments',
                    icon: 'sun',
                    content: '### Micro-Meditations\n\n**Feeding Meditation:**\nWhile feeding baby:\n- Feel baby\'s weight\n- Notice their breathing\n- Feel your own breath\n- This is the only moment that exists\n\n**Shower Meditation:**\n- Feel water on skin\n- Notice temperature\n- Smell the soap\n- Let water wash away tension\n\n**Walking Meditation:**\n- Feel feet on ground\n- Notice rhythm\n- Breathe with steps\n\n**Even 1 minute counts.** Mindfulness isn\'t about emptying your mind—it\'s about being present.',
                  },
                  {
                    id: 'tab-journal',
                    label: 'Journaling',
                    icon: 'book',
                    content: '### Processing Through Writing\n\n**Daily Check-in (2 minutes):**\n- Today I felt...\n- What I need is...\n- One thing that went well...\n- One thing I\'m grateful for...\n\n**Brain Dump (5 minutes):**\nWrite everything in your head without stopping. Don\'t edit. Let it all out.\n\n**Letter Writing:**\n- Letter to your baby\n- Letter to your pre-baby self\n- Letter to your fears\n\n**Research shows:** Journaling reduces anxiety and depression symptoms by helping process emotions.',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-coping-audio',
          layout: 'single',
          blocks: [
            {
              id: 'coping-audio',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Calming Meditation for New Parents',
                description: 'A 10-minute guided meditation for moments of overwhelm',
                duration: '10:00',
                transcript: '[Transcript] Find a comfortable position. You can do this with your baby in your arms, or alone if you have a moment. Close your eyes if you\'re comfortable. Take a deep breath...',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue',
        icon: 'arrow-right',
      },
    },

    // SCENE 4: Building Your Support Network
    {
      id: 'scene-support-network',
      type: 'exploration',
      description: 'Creating your village',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #E0E7FF 0%, #C7D2FE 100%)',
      },
      sections: [
        {
          id: 'section-support-hero',
          layout: 'single',
          blocks: [
            {
              id: 'support-hero',
              type: 'hero',
              props: {
                title: 'Building Your Village',
                subtitle: '"It takes a village" isn\'t just a saying—it\'s biology. Humans are meant to raise children in community. Let\'s build your support network intentionally.',
                alignment: 'center',
                backgroundColor: '#E0E7FF',
                textColor: '#3730A3',
              },
            },
          ],
        },
        {
          id: 'section-support-layers',
          layout: 'single',
          blocks: [
            {
              id: 'support-layers-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-inner',
                    x: 50,
                    y: 30,
                    label: 'Inner Circle',
                    content: '### Your Core Support\n\n**Who:** Partner, parents, siblings, best friends\n\n**What They Provide:**\n- Daily emotional support\n- Practical help (meals, cleaning)\n- Someone to call at 3 AM\n- Unconditional love\n\n**How to Ask:**\nBe specific: "I need you to come over Tuesday so I can shower and nap."\n\n**Nurture These Relationships:** They\'re your lifeline.',
                    icon: 'heart',
                    color: '#DC2626',
                  },
                  {
                    id: 'hotspot-community',
                    x: 30,
                    y: 50,
                    label: 'Community Support',
                    content: '### Your Extended Network\n\n**Who:** Friends, neighbors, coworkers, church/community members\n\n**What They Provide:**\n- Occasional help\n- Meals and gifts\n- Listening ear\n- Connection to outside world\n\n**How to Ask:**\nAccept offers: "Yes, I\'d love dinner Wednesday!"\n\n**Build This Circle:** Join parent groups, accept invitations.',
                    icon: 'users',
                    color: '#6366F1',
                  },
                  {
                    id: 'hotspot-professional',
                    x: 70,
                    y: 55,
                    label: 'Professional Support',
                    content: '### Expert Help\n\n**Who:**\n- Therapist/counselor\n- Psychiatrist (if needed)\n- Lactation consultant\n- Pediatrician\n- Postpartum doula\n\n**What They Provide:**\n- Expert guidance\n- Medical care\n- Objective perspective\n- Specialized support\n\n**Don\'t Wait:** Seek help early. Prevention is easier than crisis management.',
                    icon: 'briefcase',
                    color: '#10B981',
                  },
                  {
                    id: 'hotspot-peer',
                    x: 50,
                    y: 70,
                    label: 'Peer Support',
                    content: '### Others Who Get It\n\n**Who:** Other new parents, support groups, online communities\n\n**What They Provide:**\n- "Me too" moments\n- Normalization\n- Tips and tricks\n- Non-judgmental space\n\n**Where to Find:**\n- Local mom groups\n- Hospital new parent classes\n- Online forums (Postpartum Support International)\n- Apps like Peanut\n\n**You\'re Not Alone:** Every parent struggles. Connection helps.',
                    icon: 'message-circle',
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
          id: 'section-support-asking',
          layout: 'single',
          blocks: [
            {
              id: 'support-asking',
              type: 'text',
              props: {
                content: '## The Art of Asking for Help\n\n### Why It\'s Hard\n- Fear of being a burden\n- Expectation of independence\n- Not knowing what to ask for\n- Shame about needing help\n\n### Reframe\n- **You\'re not a burden.** People want to help; they don\'t know how.\n- **It\'s temporary.** This intense need won\'t last forever.\n- **You\'d do the same.** If your friend needed you, you\'d want to know.\n- **Your baby needs you well.** Getting help IS caring for your baby.\n\n### Scripts for Asking\n\n**"I\'m struggling and need help. Can you..."**\n- "...bring dinner one night this week?"\n- "...hold the baby while I shower?"\n- "...come over so I can nap for an hour?"\n- "...listen without giving advice?"\n\n**"I know you offered to help. I\'d love if you could..."**\n\n**"I\'m having a hard time. I need support."**',
                fontSize: 'lg',
                textColor: '#3730A3',
              },
            },
          ],
        },
        {
          id: 'section-support-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'support-reflection',
              type: 'reflection',
              props: {
                prompt: 'Who is in your support network? What gaps exist? What specific help do you need most? What prevents you from asking?',
                placeholder: 'Map your support network...',
                backgroundColor: '#C7D2FE',
                textColor: '#3730A3',
                required: true,
                minLength: 100,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue',
        icon: 'arrow-right',
      },
    },

    // SCENE 5: Self-Compassion & Identity
    {
      id: 'scene-self-compassion',
      type: 'concept',
      description: 'Being kind to yourself',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(99, 102, 241, 0.85)',
      },
      sections: [
        {
          id: 'section-compassion-hero',
          layout: 'single',
          blocks: [
            {
              id: 'compassion-hero',
              type: 'hero',
              props: {
                title: 'The Practice of Self-Compassion',
                subtitle: 'You are your own harshest critic. What if you treated yourself with the same kindness you\'d offer a struggling friend? Self-compassion isn\'t selfish—it\'s essential.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-compassion-elements',
          layout: 'single',
          blocks: [
            {
              id: 'compassion-elements-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-mindfulness',
                    frontContent: 'Mindfulness',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Present Moment Awareness\n\n**What It Means:**\nAcknowledging your feelings without judgment. Not suppressing, not exaggerating.\n\n**Practice:**\n"I\'m feeling overwhelmed right now. This is a difficult moment. That\'s okay."\n\n**Not:**\n"I shouldn\'t feel this way" (suppression)\n"This is the worst thing ever" (exaggeration)\n\n**The Middle Path:** This is hard, and it\'s temporary.',
                    color: '#6366F1',
                  },
                  {
                    id: 'card-common',
                    frontContent: 'Common Humanity',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### You\'re Not Alone\n\n**What It Means:**\nRecognizing that struggle is part of the shared human experience. You\'re not broken; you\'re human.\n\n**Practice:**\n"Every parent feels overwhelmed sometimes. I\'m not failing; I\'m experiencing normal parenthood."\n\n**Not:**\n"Everyone else has it together. I\'m the only one struggling."\n\n**The Truth:** Social media lies. Every parent struggles.',
                    color: '#8B5CF6',
                  },
                  {
                    id: 'card-kindness',
                    frontContent: 'Self-Kindness',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Treating Yourself Like a Friend\n\n**What It Means:**\nOffering yourself the warmth and understanding you\'d give someone you love.\n\n**Practice:**\n"What would I tell my best friend in this situation?" Then tell yourself that.\n\n**Not:**\n"You\'re so stupid for feeling this way. Get it together."\n\n**Instead:**\n"This is really hard. You\'re doing your best. It\'s okay to struggle."',
                    color: '#EC4899',
                  },
                  {
                    id: 'card-identity',
                    frontContent: 'Identity Integration',
                    frontImage: 'https://images.unsplash.com/photo-1499205974357-5aebcf9c1870?auto=format&fit=crop&q=80&w=400',
                    backContent: '### You\'re Still You\n\n**The Challenge:**\n"I used to be... now I\'m just a mom."\n\n**The Practice:**\n- You are not "just" anything\n- You are becoming, not disappearing\n- Your old self and new self can coexist\n\n**Integration:**\n- Keep one hobby (even 10 min/week)\n- Maintain friendships\n- Remember your past with love\n- Meet your new self with curiosity\n\n**You are still you, plus more.**',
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
          id: 'section-compassion-scripts',
          layout: 'single',
          blocks: [
            {
              id: 'compassion-scripts',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'script-overwhelmed',
                    title: 'When Feeling Overwhelmed',
                    content: '**Instead of:** "I can\'t handle this. I\'m a terrible parent."\n\n**Say:** "This is a really hard moment. Every parent feels this way sometimes. I\'m doing my best in an impossible situation. This feeling will pass."',
                  },
                  {
                    id: 'script-mistake',
                    title: 'When You Make a Mistake',
                    content: '**Instead of:** "I\'m so stupid. I can\'t believe I did that."\n\n**Say:** "I made a mistake. That\'s human. I can learn from this and move on. One mistake doesn\'t define me as a parent."',
                  },
                  {
                    id: 'script-comparison',
                    title: 'When Comparing to Others',
                    content: '**Instead of:** "Everyone else has it together. Why can\'t I?"\n\n**Say:** "I\'m comparing my inside to their outside. Social media isn\'t reality. Every parent struggles. My journey is unique and valid."',
                  },
                  {
                    id: 'script-anger',
                    title: 'When Feeling Angry',
                    content: '**Instead of:** "I shouldn\'t feel angry at my baby. I\'m a bad parent."\n\n**Say:** "I\'m feeling angry, and that\'s okay. Emotions aren\'t actions. I can feel angry and still be a loving parent. I need a moment to regulate."',
                  },
                ],
              },
            },
          ],
        },
        {
          id: 'section-compassion-audio',
          layout: 'single',
          blocks: [
            {
              id: 'compassion-audio',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Self-Compassion Meditation',
                description: 'A 12-minute guided practice in treating yourself with kindness',
                duration: '12:00',
                transcript: '[Transcript] Find a comfortable position. Place one hand on your heart, one on your belly. Feel the warmth of your own hands. Take a deep breath. Today, we practice being your own best friend...',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue',
        icon: 'arrow-right',
      },
    },

    // SCENE 6: When to Seek Professional Help
    {
      id: 'scene-professional-help',
      type: 'exploration',
      description: 'Knowing when you need more',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #C7D2FE 0%, #A5B4FC 100%)',
      },
      sections: [
        {
          id: 'section-help-hero',
          layout: 'single',
          blocks: [
            {
              id: 'help-hero',
              type: 'hero',
              props: {
                title: 'Seeking Professional Help',
                subtitle: 'There is no shame in needing more support. In fact, recognizing when you need help and seeking it is a sign of strength and love for yourself and your baby.',
                alignment: 'center',
                backgroundColor: '#C7D2FE',
                textColor: '#3730A3',
              },
            },
          ],
        },
        {
          id: 'section-help-when',
          layout: 'single',
          blocks: [
            {
              id: 'help-when-text',
              type: 'text',
              props: {
                content: '## When to Seek Help\n\n### Seek Help If You Experience:\n\n**Persistent Symptoms (beyond 2 weeks):**\n- Sadness that won\'t lift\n- Anxiety that won\'t quiet\n- Anger that feels out of control\n- Hopelessness\n\n**Interference with Daily Life:**\n- Can\'t care for yourself\n- Can\'t care for baby\n- Can\'t sleep even when baby sleeps\n- Can\'t eat or eating too much\n\n**Scary Thoughts:**\n- Thoughts of harming yourself\n- Thoughts of harming baby\n- Intrusive thoughts that won\'t stop\n- Feeling detached from reality\n\n**Difficulty Bonding:**\n- Feeling nothing for baby\n- Resenting baby\n- Afraid to be alone with baby\n\n---\n\n**These are NOT character flaws.** They are medical conditions that need treatment. You deserve help.',
                fontSize: 'lg',
                textColor: '#3730A3',
              },
            },
          ],
        },
        {
          id: 'section-help-types',
          layout: 'two-column',
          blocks: [
            {
              id: 'help-types-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'type-therapy',
                    title: 'Talk Therapy',
                    content: '**Types:**\n- Cognitive Behavioral Therapy (CBT)\n- Interpersonal Therapy (IPT)\n- Acceptance and Commitment Therapy (ACT)\n\n**What to Expect:**\n- Weekly sessions\n- Learn coping skills\n- Process emotions\n- Challenge negative thoughts\n\n**Finding a Therapist:**\n- Ask OB/pediatrician for referral\n- Psychology Today directory\n- Postpartum Support International',
                  },
                  {
                    id: 'type-medication',
                    title: 'Medication',
                    content: '**Types:**\n- Antidepressants (SSRIs)\n- Anti-anxiety medications\n\n**Safety:**\n- Many are safe while breastfeeding\n- Discuss with psychiatrist/OB\n- Benefits often outweigh risks\n\n**What to Expect:**\n- 2-6 weeks to feel effects\n- May need dosage adjustment\n- Often combined with therapy\n\n**Note:** Medication isn\'t failure. It\'s treatment.',
                  },
                  {
                    id: 'type-support',
                    title: 'Support Groups',
                    content: '**Types:**\n- In-person groups\n- Online communities\n- Postpartum Support International groups\n\n**Benefits:**\n- "Me too" moments\n- Reduce isolation\n- Learn from others\n- Normalize your experience\n\n**Finding Groups:**\n- Local hospitals\n- PSI directory\n- Facebook groups (moderated)',
                  },
                ],
              },
            },
            {
              id: 'help-resources',
              type: 'text',
              props: {
                content: '## Emergency Resources\n\n### Postpartum Support International\n**Helpline:** 1-800-944-4773\n**Text:** 503-894-9453\n**Website:** postpartum.net\n\n### National Suicide Prevention Lifeline\n**Call/Text:** 988\n\n### Crisis Text Line\n**Text:** HOME to 741741\n\n### Emergency\n**Call:** 911\n\n---\n\n**Save these numbers.** You may never need them, but having them provides peace of mind.',
                fontSize: 'base',
                textColor: '#3730A3',
              },
            },
          ],
        },
        {
          id: 'section-help-scenario',
          layout: 'single',
          blocks: [
            {
              id: 'help-scenario',
              type: 'scenario',
              props: {
                title: 'Scenario: Recognizing the Need',
                context: 'Your baby is 6 weeks old. You\'ve been feeling increasingly sad, crying daily, and having trouble getting out of bed. Your partner is worried and suggested you might have postpartum depression. You feel defensive and ashamed. What do you do?',
                choices: [
                  {
                    id: 'choice-dismiss',
                    label: 'Dismiss the Concern',
                    description: 'You\'re just tired. It\'ll pass.',
                    icon: 'x-circle',
                    outcome: {
                      title: 'A Common Response',
                      content: 'Denial is common, but dismissing real symptoms can lead to:\n- Worsening condition\n- Longer suffering\n- Impact on bonding\n- Impact on family\n\n**Better approach:** Listen to your partner\'s concern. They see you from the outside. Their worry is data, not criticism.',
                      nextScene: null,
                      points: 25,
                    },
                  },
                  {
                    id: 'choice-assess',
                    label: 'Take a Screening',
                    description: 'Use an online screening tool to check',
                    icon: 'check-circle',
                    outcome: {
                      title: 'Great First Step!',
                      content: 'Screening tools like the Edinburgh Postnatal Depression Scale (EPDS) can help you understand if what you\'re experiencing is within normal range or needs attention.\n\n**Next Steps:**\n- Take the screening honestly\n- If elevated, call your OB or primary care\n- Know that treatment is available and effective\n\n**Remember:** Screening isn\'t diagnosis. It\'s information to help you decide next steps.',
                      nextScene: null,
                      points: 175,
                    },
                  },
                  {
                    id: 'choice-call',
                    label: 'Call Your Doctor',
                    description: 'Make an appointment to discuss how you\'re feeling',
                    icon: 'phone',
                    outcome: {
                      title: 'Excellent Choice!',
                      content: 'This is exactly right. Your healthcare provider can:\n- Screen for postpartum conditions\n- Discuss treatment options\n- Refer to specialists if needed\n- Provide reassurance and support\n\n**What to Say:**\n"I\'ve been feeling really low since the baby came. I\'m crying a lot and having trouble functioning. I\'m worried I might have postpartum depression."\n\n**You deserve support.** Asking is an act of courage.',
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
      ],
      navigation: {
        type: 'button',
        label: 'Complete Journey',
        icon: 'award',
      },
    },

    // SCENE 7: Course Completion
    {
      id: 'scene-wellness-completion',
      type: 'summary',
      description: 'Your wellness journey continues',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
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
                title: 'Your Mental Health Matters 💜',
                subtitle: 'You\'ve completed the Mental Wellness Journey. You now have tools, knowledge, and resources to care for your emotional health. Remember: seeking help is strength, not weakness.',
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
                content: '## Your Wellness Toolkit\n\n### 🧠 Understanding\nYou know the difference between baby blues and postpartum conditions, and when to seek help.\n\n### 🛠️ Coping Tools\nYou have breathing techniques, grounding exercises, and mindfulness practices for difficult moments.\n\n### 👥 Support Network\nYou\'ve mapped your village and learned how to ask for help.\n\n### 💜 Self-Compassion\nYou practice treating yourself with the kindness you\'d offer a friend.\n\n### 📞 Resources\nYou have emergency numbers and know where to turn for professional support.\n\n---\n\n**Remember:** Your mental health is just as important as your physical health. You cannot pour from an empty cup. Taking care of yourself IS taking care of your baby.',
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
                    id: 'resource-meditations',
                    title: '🧘 Guided Meditations',
                    content: '10 guided meditations specifically for postpartum emotions: anxiety, overwhelm, self-compassion, and more.',
                  },
                  {
                    id: 'resource-journal',
                    title: '📓 Journaling Prompts',
                    content: '50 journal prompts for processing postpartum emotions, building self-compassion, and tracking your journey.',
                  },
                  {
                    id: 'resource-crisis',
                    title: '🆘 Crisis Resources Card',
                    content: 'Printable card with all emergency numbers and resources. Keep in your wallet or near your phone.',
                  },
                ],
              },
            },
            {
              id: 'completion-next',
              type: 'text',
              props: {
                content: '## Continue Your Journey\n\n**Recommended Next:**\n\n1. **Mother\'s Healing Sanctuary**\n   Holistic wellness practices\n\n2. **Partner Support System**\n   Build your team together\n\n3. **The 40-Day Recovery**\n   Cultural healing wisdom',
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
    requiredScenes: ['scene-emotional-landscape', 'scene-baby-blues-conditions', 'scene-coping-strategies', 'scene-support-network', 'scene-professional-help'],
    minimumProgress: 85,
    requireAllReflections: true,
    certificate: {
      title: 'Mental Wellness Advocate',
      description: 'Completed comprehensive training in postpartum mental health awareness and self-care.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'beginner',
    duration: '60-75 minutes',
    category: 'mental-health',
    tags: ['mental-health', 'postpartum-depression', 'anxiety', 'self-care', 'support', 'emotional-wellness'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default mentalWellnessJourneyCourse;

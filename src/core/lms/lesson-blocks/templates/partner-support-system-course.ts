/**
 * Course 9: Partner Support System - A Family Bonding Experience
 * A collaborative course for partners to build teamwork and support systems
 * Features: Role division, communication tools, bonding activities, conflict resolution
 */

import { InteractiveLesson } from '../scene-types';

export const partnerSupportSystemCourse: InteractiveLesson = {
  id: 'course-partner-support',
  title: 'Partner Support System: Building Your Parenting Team',
  description: 'A course designed for both parents to take together. Build communication skills, divide responsibilities fairly, strengthen your bond, and create a supportive family environment for your new baby.',
  theme: {
    primaryColor: '#0891B2',
    secondaryColor: '#06B6D4',
    backgroundColor: '#ECFEFF',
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
    // SCENE 1: Welcome to Your Team
    {
      id: 'scene-team-welcome',
      type: 'welcome',
      description: 'Welcome to your parenting partnership',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(8, 145, 178, 0.8)',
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
                image: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=1920',
                title: 'You\'re a Team Now',
                subtitle: 'Two people, one baby, a lifetime of partnership. This course is designed for both of you to take together. You\'ll learn to communicate, divide responsibilities, support each other, and build the family you dream of.',
                alignment: 'center',
                overlayOpacity: 0.6,
                overlayColor: '#0891B2',
                showBadge: true,
                badgeText: 'For Both Parents',
                badgeIcon: 'users',
              },
            },
          ],
        },
        {
          id: 'section-welcome-quiz',
          layout: 'single',
          blocks: [
            {
              id: 'welcome-quiz',
              type: 'scenario',
              props: {
                title: 'Opening Discussion: Your Expectations',
                context: 'Before diving in, let\'s understand where each of you is coming from. Each partner should answer these questions honestly, then discuss together.',
                choices: [
                  {
                    id: 'choice-expectations',
                    label: 'Share Expectations',
                    description: 'What did you expect parenthood would be like? How is reality different?',
                    icon: 'message-circle',
                    outcome: {
                      title: 'Discussion Time',
                      content: '**For Each Partner to Answer:**\n\n1. What did you expect parenthood would be like?\n2. How is reality different from expectations?\n3. What has surprised you most?\n4. What are you most proud of?\n5. What do you need more help with?\n\n**Discuss Together:**\n- Where do your expectations align?\n- Where do they differ?\n- How can you support each other\'s needs?\n\n**No judgment here.** Understanding each other\'s perspective is the first step to teamwork.',
                      nextScene: null,
                      points: 100,
                    },
                  },
                  {
                    id: 'choice-roles',
                    label: 'Discuss Roles',
                    description: 'What do you think each person\'s role should be?',
                    icon: 'users',
                    outcome: {
                      title: 'Discussion Time',
                      content: '**For Each Partner to Answer:**\n\n1. What do you think a "good mother" does?\n2. What do you think a "good father/partner" does?\n3. Where did these ideas come from? (Your parents? Society?)\n4. What would you like your role to actually be?\n\n**Discuss Together:**\n- Where do your ideas about roles align?\n- Where do they conflict?\n- What roles feel fair to both of you?\n\n**Challenge assumptions.** You get to define your own family roles.',
                      nextScene: null,
                      points: 100,
                    },
                  },
                  {
                    id: 'choice-concerns',
                    label: 'Share Concerns',
                    description: 'What are you worried about in your partnership?',
                    icon: 'heart',
                    outcome: {
                      title: 'Discussion Time',
                      content: '**For Each Partner to Answer:**\n\n1. What concerns do you have about your relationship since baby arrived?\n2. What do you miss about your pre-baby relationship?\n3. What would make you feel more supported?\n4. What do you wish your partner understood?\n\n**Discuss Together:**\n- Listen without defending\n- Validate each other\'s concerns\n- Identify one thing you can each work on\n\n**Vulnerability builds connection.** It\'s okay to admit struggles.',
                      nextScene: null,
                      points: 100,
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
        label: 'Begin Building Your Team',
        icon: 'arrow-right',
      },
    },

    // SCENE 2: The Fair Division
    {
      id: 'scene-fair-division',
      type: 'exploration',
      description: 'Dividing responsibilities fairly',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #ECFEFF 0%, #CFFAFE 100%)',
      },
      sections: [
        {
          id: 'section-division-hero',
          layout: 'single',
          blocks: [
            {
              id: 'division-hero',
              type: 'hero',
              props: {
                title: 'The Fair Division',
                subtitle: '"Fair" doesn\'t always mean 50/50. It means both partners feel the division is equitable, their contributions are valued, and their needs are met. Let\'s create a system that works for your family.',
                alignment: 'center',
                backgroundColor: '#ECFEFF',
                textColor: '#164E63',
              },
            },
          ],
        },
        {
          id: 'section-division-categories',
          layout: 'single',
          blocks: [
            {
              id: 'division-categories-tabs',
              type: 'tabs',
              props: {
                style: 'pills',
                position: 'left',
                tabs: [
                  {
                    id: 'tab-baby',
                    label: 'Baby Care',
                    icon: 'baby',
                    content: '### Direct Baby Care Tasks\n\n**Feeding:**\n- Breastfeeding (mom only, but partner can bring baby, burp after)\n- Bottle feeding (either partner)\n- Preparing bottles/pumping supplies\n\n**Diapering:**\n- Changing diapers\n- Diaper supply management\n\n**Soothing:**\n- Rocking, walking, bouncing\n- Using the 5 S\'s\n- Nighttime soothing\n\n**Sleep:**\n- Getting baby to sleep\n- Night wakings\n- Naps\n\n**Discussion:** Who does what? Who needs more training?',
                  },
                  {
                    id: 'tab-household',
                    label: 'Household',
                    icon: 'home',
                    content: '### Household Tasks\n\n**Daily:**\n- Meal preparation\n- Dishes\n- Laundry (especially baby items!)\n- Tidying\n\n**Weekly:**\n- Grocery shopping\n- Bathroom cleaning\n- Vacuuming/mopping\n- Changing sheets\n\n**As Needed:**\n- Deep cleaning\n- Home maintenance\n- Car maintenance\n\n**Discussion:** Who did these before baby? How has it changed? What\'s realistic now?',
                  },
                  {
                    id: 'tab-emotional',
                    label: 'Emotional Labor',
                    icon: 'heart',
                    content: '### The Invisible Work\n\n**Mental Load:**\n- Tracking baby\'s schedule\n- Remembering appointments\n- Researching baby care\n- Managing supplies (diapers, clothes)\n- Planning for future needs\n\n**Emotional Support:**\n- Listening without fixing\n- Validating feelings\n- Providing reassurance\n- Noticing when partner is struggling\n\n**Relationship Maintenance:**\n- Initiating connection\n- Planning time together\n- Checking in emotionally\n\n**Discussion:** Who carries the mental load? Is it balanced?',
                  },
                  {
                    id: 'tab-work',
                    label: 'Work & Career',
                    icon: 'briefcase',
                    content: '### Balancing Work and Family\n\n**If Both Work:**\n- How do you handle baby\'s sick days?\n- Who takes baby to appointments?\n- How do you manage work-from-home with baby?\n\n**If One Stays Home:**\n- That IS work (don\'t forget it!)\n- How does working partner help when home?\n- How does stay-home parent get breaks?\n\n**Leave Policies:**\n- Parental leave for both?\n- How to maximize leave together?\n- Transitioning back to work?\n\n**Discussion:** How do work responsibilities affect home responsibilities?',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-division-exercise',
          layout: 'single',
          blocks: [
            {
              id: 'division-exercise',
              type: 'reflection',
              props: {
                prompt: 'Create your division plan together. List all tasks, assign primary responsibility, and discuss what "fair" looks like for your family. What tasks does each person prefer? What needs renegotiation?',
                placeholder: 'Write your division plan here...',
                backgroundColor: '#CFFAFE',
                textColor: '#164E63',
                required: true,
                minLength: 150,
              },
            },
          ],
        },
        {
          id: 'section-division-tips',
          layout: 'single',
          blocks: [
            {
              id: 'division-tips-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'tip-shifts',
                    title: 'The Shift System',
                    content: '**How It Works:**\nDivide the day/night into shifts where one parent is "on duty" and one is "off duty."\n\n**Example:**\n- Partner A: 8 PM - 2 AM (can sleep after 2 AM)\n- Partner B: 2 AM - 8 AM (can sleep before 2 AM)\n\n**Benefits:**\n- Each person gets guaranteed rest\n- Clear responsibility\n- No "who should get up?" confusion\n\n**Best For:** Night wakings, weekends, fussy periods',
                  },
                  {
                    id: 'tip-specialties',
                    title: 'The Specialist Approach',
                    content: '**How It Works:**\nEach partner becomes the "expert" in certain areas.\n\n**Examples:**\n- Partner A: Bath time specialist\n- Partner B: Bedtime routine specialist\n- Partner A: Morning routine\n- Partner B: Evening routine\n\n**Benefits:**\n- Builds confidence\n- Clear ownership\n- Baby gets consistent care\n\n**Caution:** Don\'t become the ONLY one who can do it (creates burden)',
                  },
                  {
                    id: 'tip-checkins',
                    title: 'Weekly Check-ins',
                    content: '**The Practice:**\nOnce a week, sit down together for 15 minutes to discuss:\n\n**Questions:**\n- How did this week feel for each of us?\n- What worked well in our division?\n- What felt unbalanced?\n- What do we need to adjust?\n- How can we support each other better?\n\n**When:** Sunday evening, during nap time, whenever works\n\n**Why:** Needs change. What worked at 2 weeks won\'t work at 2 months. Regular check-ins keep you aligned.',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Communication',
        icon: 'arrow-right',
      },
    },

    // SCENE 3: Communication Toolkit
    {
      id: 'scene-communication',
      type: 'concept',
      description: 'Tools for effective communication',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(6, 182, 212, 0.85)',
      },
      sections: [
        {
          id: 'section-comm-hero',
          layout: 'single',
          blocks: [
            {
              id: 'comm-hero',
              type: 'hero',
              props: {
                title: 'Communication Toolkit',
                subtitle: 'Sleep deprivation, stress, and new responsibilities can strain even the best communication. Let\'s equip you with tools to navigate difficult conversations and maintain your connection.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-comm-tools',
          layout: 'single',
          blocks: [
            {
              id: 'comm-tools-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-statements',
                    frontContent: '"I" Statements',
                    frontImage: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Own Your Feelings\n\n**Instead of:**\n"You never help with the baby."\n\n**Try:**\n"I feel overwhelmed when I\'m alone with the baby for long stretches. I need more support."\n\n**Formula:**\n"I feel [emotion] when [situation]. I need [specific request]."\n\n**Why It Works:**\n- Doesn\'t put partner on defensive\n- Clearly states your need\n- Invites collaboration, not conflict',
                    color: '#0891B2',
                  },
                  {
                    id: 'card-listen',
                    frontContent: 'Active Listening',
                    frontImage: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Hear to Understand\n\n**Steps:**\n1. **Stop what you\'re doing**\n2. **Make eye contact**\n3. **Listen without planning response**\n4. **Reflect back:** "What I\'m hearing is..."\n5. **Ask:** "Is that right?"\n6. **Validate:** "That makes sense because..."\n\n**Don\'t:**\n- Interrupt\n- Defend yourself\n- Minimize their feelings\n- Jump to solutions\n\n**Do:**\n- Seek to understand first\n- Validate emotions\n- Ask what they need',
                    color: '#06B6D4',
                  },
                  {
                    id: 'card-timeout',
                    frontContent: 'The Timeout Rule',
                    frontImage: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=400',
                    backContent: '### When Emotions Run High\n\n**The Rule:**\nEither partner can call a timeout during conflict. It must be honored.\n\n**How:**\n1. Say: "I need a timeout. Let\'s come back to this in [time]."\n2. Separate for at least 20 minutes\n3. Do something calming (not ruminating!)\n4. Return at agreed time\n5. Resume with calm\n\n**Why:**\n- Sleep deprivation makes regulation hard\n- Fighting in front of baby is harmful\n- Timeouts prevent saying things you regret',
                    color: '#F59E0B',
                  },
                  {
                    id: 'card-appreciation',
                    frontContent: 'Daily Appreciation',
                    frontImage: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Build the Positive Bank\n\n**The Practice:**\nEvery day, tell your partner one thing you appreciate about them.\n\n**Examples:**\n- "Thank you for getting up with the baby last night."\n- "I love how you calm the baby when they\'re fussy."\n- "I appreciate you making dinner tonight."\n\n**Why It Matters:**\n- 5:1 ratio (5 positives for every 1 negative)\n- Builds goodwill\n- Keeps you connected\n- Makes difficult conversations easier',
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
          id: 'section-comm-scripts',
          layout: 'single',
          blocks: [
            {
              id: 'comm-scripts',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'script-tired',
                    title: 'When You\'re Both Exhausted',
                    content: '**Instead of:** "You don\'t understand how tired I am!"\n\n**Try:** "We\'re both running on empty. Can we figure out a way to both get some rest? Maybe we could take shifts tonight?"\n\n**Key:** Acknowledge both people\'s struggle. Seek solutions together.',
                  },
                  {
                    id: 'script-unfair',
                    title: 'When It Feels Unfair',
                    content: '**Instead of:** "Why am I doing everything?"\n\n**Try:** "I\'m feeling like the division of labor isn\'t working for me right now. Can we sit down and look at what needs to be done and how we can rebalance?"\n\n**Key:** Name the problem without blame. Invite collaboration.',
                  },
                  {
                    id: 'script-disagree',
                    title: 'When You Disagree About Baby Care',
                    content: '**Instead of:** "You\'re doing it wrong!"\n\n**Try:** "I noticed you did X differently than I do. Can you tell me about your approach? I want to understand your thinking."\n\n**Key:** Assume good intent. Seek to understand. Find common ground.',
                  },
                  {
                    id: 'script-resentment',
                    title: 'When Resentment Builds',
                    content: '**Instead of:** Silent resentment that explodes later\n\n**Try:** "I\'ve been feeling some resentment building up about [issue]. I don\'t want it to damage our relationship. Can we talk about it?"\n\n**Key:** Name it early. Address it before it grows. Seek resolution together.',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Bonding',
        icon: 'arrow-right',
      },
    },

    // SCENE 4: Bonding as a Family
    {
      id: 'scene-family-bonding',
      type: 'exploration',
      description: 'Strengthening your family connection',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #CFFAFE 0%, #A5F3FC 100%)',
      },
      sections: [
        {
          id: 'section-bonding-hero',
          layout: 'single',
          blocks: [
            {
              id: 'bonding-hero',
              type: 'hero',
              props: {
                title: 'Bonding as a Family',
                subtitle: 'The early days are intense, but they\'re also an opportunity to build the foundation of your family culture. Let\'s create intentional bonding practices that will last a lifetime.',
                alignment: 'center',
                backgroundColor: '#CFFAFE',
                textColor: '#164E63',
              },
            },
          ],
        },
        {
          id: 'section-bonding-activities',
          layout: 'single',
          blocks: [
            {
              id: 'bonding-activities-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-skin',
                    x: 30,
                    y: 40,
                    label: 'Skin-to-Skin for Both',
                    content: '### Not Just for Moms\n\n**Why It Matters:**\n- Bonding for both parents\n- Regulates baby\'s systems\n- Builds confidence\n- Creates connection\n\n**For Partners:**\n- Skin-to-skin after bottle feeds\n- During naps\n- Bath time together\n- Any quiet moment\n\n**Duration:** Even 15 minutes has benefits',
                    icon: 'heart',
                    color: '#EC4899',
                  },
                  {
                    id: 'hotspot-routines',
                    x: 50,
                    y: 30,
                    label: 'Special Routines',
                    content: '### Create "Our Thing"\n\n**Examples:**\n- Partner A: Morning routine (feed, change, play)\n- Partner B: Bedtime routine (bath, book, feed)\n- Together: Weekend morning snuggles\n- Together: Evening walk with baby\n\n**Why It Matters:**\n- Each parent has special connection\n- Baby learns to trust both\n- Creates family rituals\n- Builds confidence for both parents',
                    icon: 'star',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-talk',
                    x: 70,
                    y: 45,
                    label: 'Talking to Baby',
                    content: '### Narrate Your Life\n\n**Why It Matters:**\n- Language development\n- Voice recognition\n- Bonding through attention\n- Shows baby they matter\n\n**For Both Parents:**\n- Narrate activities: "Now we\'re changing your diaper"\n- Read books aloud\n- Sing songs\n- Tell stories about your day\n\n**Baby is listening.** Both voices should be familiar.',
                    icon: 'message-circle',
                    color: '#0891B2',
                  },
                  {
                    id: 'hotspot-couple',
                    x: 50,
                    y: 65,
                    label: 'Couple Time',
                    content: '### Don\'t Forget Your Relationship\n\n**Why It Matters:**\n- Baby needs parents who are connected\n- Models healthy relationship\n- Fills your cups\n- Prevents resentment\n\n**Ideas:**\n- 10 minutes of undivided attention daily\n- Weekly "meeting" (check-in, no phones)\n- Monthly date (even at home with sleeping baby)\n- Small gestures (note, favorite snack)\n\n**The relationship is the foundation** of the family.',
                    icon: 'heart',
                    color: '#DC2626',
                  },
                ],
                showProgress: true,
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-bonding-challenges',
          layout: 'single',
          blocks: [
            {
              id: 'bonding-challenges',
              type: 'process',
              props: {
                title: 'Weekly Bonding Challenges',
                steps: [
                  {
                    id: 'week-1',
                    title: 'Week 1: Daily Appreciation',
                    description: 'Each day, tell your partner one specific thing you appreciate about them as a parent. Be specific: "I loved how you sang to the baby during that fussy time."',
                    icon: '1',
                  },
                  {
                    id: 'week-2',
                    title: 'Week 2: Skin-to-Skin Swap',
                    description: 'Each partner does skin-to-skin with baby for at least 15 minutes daily. Share what you notice about baby during this time.',
                    icon: '2',
                  },
                  {
                    id: 'week-3',
                    title: 'Week 3: The Check-In',
                    description: 'Have a 15-minute weekly meeting. Discuss: How are we doing? What\'s working? What needs adjustment? How can we support each other better?',
                    icon: '3',
                  },
                  {
                    id: 'week-4',
                    title: 'Week 4: Couple Time',
                    description: 'Schedule 30 minutes of couple time (baby can be nearby sleeping). No phones, no chores. Just connection.',
                    icon: '4',
                  },
                ],
                layout: 'vertical',
                showProgress: true,
              },
            },
          ],
        },
        {
          id: 'section-bonding-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'bonding-reflection',
              type: 'reflection',
              props: {
                prompt: 'What bonding activities are you already doing? What would you like to add? How can you protect time for your relationship amid the demands of new parenthood?',
                placeholder: 'Plan your family bonding practices...',
                backgroundColor: '#A5F3FC',
                textColor: '#164E63',
                required: true,
                minLength: 100,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Support',
        icon: 'arrow-right',
      },
    },

    // SCENE 5: Supporting Each Other's Mental Health
    {
      id: 'scene-supporting-mental-health',
      type: 'concept',
      description: 'Being there for each other',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1529156082018-6f6d5a729722?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(8, 145, 178, 0.85)',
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
                title: 'Supporting Each Other\'s Mental Health',
                subtitle: 'Both parents can struggle with mental health during the postpartum period. Paternal/partner postpartum depression is real. Learn to recognize the signs in yourself and each other.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-mental-signs',
          layout: 'single',
          blocks: [
            {
              id: 'mental-signs-tabs',
              type: 'tabs',
              props: {
                style: 'underline',
                position: 'top',
                tabs: [
                  {
                    id: 'tab-mom',
                    label: 'Signs in Birthing Parent',
                    icon: 'heart',
                    content: '### Watch for These Signs\n\n**In Your Partner:**\n- Persistent sadness or tearfulness\n- Withdrawal from you or baby\n- Changes in eating or sleeping\n- Expressions of hopelessness\n- Difficulty bonding with baby\n- Anxiety that seems excessive\n- Saying things like "I\'m a bad mom"\n\n**What to Do:**\n- Express concern gently: "I\'ve noticed you seem really down lately. I\'m worried about you."\n- Encourage professional help\n- Offer to make appointments\n- Take on more baby care temporarily\n- Reassure: "This isn\'t your fault. You deserve support."',
                  },
                  {
                    id: 'tab-partner',
                    label: 'Signs in Non-Birthing Parent',
                    icon: 'users',
                    content: '### Partner Depression Is Real\n\n**Signs in Yourself or Your Partner:**\n- Withdrawal from family\n- Irritability or anger\n- Working longer hours (avoidance)\n- Increased substance use\n- Changes in eating or sleeping\n- Expressions of inadequacy\n- Feeling disconnected from baby\n\n**Prevalence:** Up to 10% of fathers/partners experience depression\n\n**What to Do:**\n- Name it: "I think I might be struggling"\n- Seek professional help\n- Talk to your partner\n- Increase involvement with baby (helps!)\n- Join a fathers\'/partners\' support group',
                  },
                  {
                    id: 'tab-support',
                    label: 'How to Support Each Other',
                    icon: 'heart',
                    content: '### Being There\n\n**For Each Other:**\n- **Listen without fixing** (sometimes they just need to vent)\n- **Validate feelings** ("That sounds really hard")\n- **Offer specific help** ("I\'ll take the baby for an hour so you can rest")\n- **Check in regularly** ("How are you really doing?")\n- **Watch for warning signs** and speak up\n- **Encourage professional help** without shame\n\n**Together:**\n- Protect each other\'s sleep\n- Create space for breaks\n- Be honest about your own struggles\n- Attend appointments together\n- Celebrate small wins',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-mental-scenario',
          layout: 'single',
          blocks: [
            {
              id: 'mental-scenario',
              type: 'scenario',
              props: {
                title: 'Scenario: Recognizing Struggle',
                context: 'Your partner has been increasingly irritable, sleeping poorly even when baby sleeps, and making comments like "I\'m ruining everything." You\'re concerned they might be struggling with depression. What do you do?',
                choices: [
                  {
                    id: 'choice-ignore',
                    label: 'Wait and See',
                    description: 'It\'s probably just sleep deprivation. It\'ll pass.',
                    icon: 'clock',
                    outcome: {
                      title: 'Risky Approach',
                      content: 'While sleep deprivation is real, dismissing these signs can lead to:\n- Worsening condition\n- Longer suffering\n- Impact on the whole family\n- Missing a treatable condition\n\n**Better approach:** Trust your instincts. If you\'re concerned, say something. Early intervention leads to better outcomes.',
                      nextScene: null,
                      points: 25,
                    },
                  },
                  {
                    id: 'choice-talk',
                    label: 'Start a Conversation',
                    description: 'Express your concern and ask how they\'re really feeling',
                    icon: 'message-circle',
                    outcome: {
                      title: 'Excellent First Step!',
                      content: 'Here\'s how to approach it:\n\n**Choose a calm moment:** Not during a fight or crisis\n\n**Express concern:** "I\'ve noticed you haven\'t seemed like yourself lately. I\'m worried about you."\n\n**Ask directly:** "How are you really doing? It\'s okay to not be okay."\n\n**Listen:** Let them talk without interrupting or fixing\n\n**Offer support:** "What would help you right now? Can I help you find professional support?"\n\n**Reassure:** "This isn\'t your fault. You deserve to feel better."',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-appoint',
                    label: 'Make an Appointment',
                    description: 'Schedule a doctor appointment for them',
                    icon: 'calendar',
                    outcome: {
                      title: 'Good Intentions, But...',
                      content: 'While making an appointment shows care, doing it without discussing first can feel controlling or dismissive.\n\n**Better approach:**\n1. Talk first (see above)\n2. If they agree they need help, THEN offer to make the appointment\n3. Offer to go with them\n4. Follow up with support\n\n**Autonomy matters.** Work together, not around them.',
                      nextScene: null,
                      points: 75,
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
        label: 'Complete Course',
        icon: 'award',
      },
    },

    // SCENE 6: Course Completion
    {
      id: 'scene-partner-completion',
      type: 'summary',
      description: 'Your team is ready',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)',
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
                title: 'Your Team Is Ready! 👫',
                subtitle: 'You\'ve completed the Partner Support System course together. You now have tools for communication, fair division, bonding, and supporting each other\'s mental health. Your family is stronger because you did this together.',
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
                content: '## Your Team Toolkit\n\n### 📋 Fair Division\nYou\'ve created a system for dividing responsibilities that feels equitable to both partners.\n\n### 💬 Communication\nYou have tools for difficult conversations: "I" statements, active listening, timeouts, and daily appreciation.\n\n### 👨‍👩‍👧 Bonding\nYou\'ve established practices for family bonding and protecting your couple relationship.\n\n### 💜 Mental Health Support\nYou can recognize signs of struggle in yourself and each other, and know how to seek help.\n\n---\n\n**Remember:** You\'re on the same team. When conflicts arise, remember: it\'s not you vs. your partner. It\'s both of you vs. the problem. Work together, support each other, and build the family you dream of.',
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
                    id: 'resource-division',
                    title: '📋 Task Division Template',
                    content: 'Printable template for dividing household and baby care tasks, with space for weekly check-ins.',
                  },
                  {
                    id: 'resource-scripts',
                    title: '💬 Communication Scripts',
                    content: 'Cheat sheet of helpful phrases for common conflict situations.',
                  },
                  {
                    id: 'resource-checkin',
                    title: '🗓️ Weekly Meeting Guide',
                    content: 'Template for weekly partner check-ins to keep your team aligned.',
                  },
                ],
              },
            },
            {
              id: 'completion-next',
              type: 'text',
              props: {
                content: '## Continue Your Journey\n\n**Recommended Next:**\n\n1. **Mental Wellness Journey**\n   Deep dive into emotional health\n\n2. **Mother\'s Healing Sanctuary**\n   Holistic wellness practices\n\n3. **The 40-Day Recovery**\n   Cultural healing wisdom',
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
    requiredScenes: ['scene-team-welcome', 'scene-fair-division', 'scene-communication', 'scene-family-bonding', 'scene-supporting-mental-health'],
    minimumProgress: 85,
    requireAllReflections: true,
    certificate: {
      title: 'Partner Support Team Certified',
      description: 'Completed comprehensive training in partnership communication, fair division of labor, and family bonding.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'beginner',
    duration: '55-70 minutes',
    category: 'relationship',
    tags: ['partnership', 'communication', 'teamwork', 'bonding', 'mental-health', 'family'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default partnerSupportSystemCourse;

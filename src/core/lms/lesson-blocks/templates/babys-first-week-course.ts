/**
 * Course 4: Baby's First Week - A Day-by-Day Experience
 * An immersive daily guide through your newborn's first seven days
 * Features: Daily journals, milestone tracking, interactive care routines, video diaries
 */

import { InteractiveLesson } from '../scene-types';

export const babysFirstWeekCourse: InteractiveLesson = {
  id: 'course-babys-first-week',
  title: 'Baby\'s First Week: Seven Days of Discovery',
  description: 'Experience each day of your newborn\'s first week as it unfolds. Learn what to expect, track milestones, and build confidence through daily guided experiences.',
  theme: {
    primaryColor: '#06B6D4',
    secondaryColor: '#3B82F6',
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
    // DAY 1: The Arrival Day
    {
      id: 'scene-day-1',
      type: 'welcome',
      description: 'Day 1: Welcome to your new world',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(6, 182, 212, 0.75)',
      },
      sections: [
        {
          id: 'section-day1-hero',
          layout: 'single',
          blocks: [
            {
              id: 'day1-hero',
              type: 'hero',
              props: {
                image: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
                title: 'Day 1: Hello, World',
                subtitle: 'Your baby has arrived! Today is about meeting each other, recovering from birth, and beginning your journey together. Every cry, every look, every touch is a new discovery.',
                alignment: 'center',
                overlayOpacity: 0.6,
                overlayColor: '#06B6D4',
                showBadge: true,
                badgeText: 'Day 1 of 7',
                badgeIcon: 'sun',
              },
            },
          ],
        },
        {
          id: 'section-day1-expect',
          layout: 'two-column',
          blocks: [
            {
              id: 'day1-expect-text',
              type: 'text',
              props: {
                content: '## What to Expect Today\n\n### Your Baby\n- **Sleep**: 16-18 hours (in short bursts)\n- **Feeds**: 8-12 times (every 1-3 hours)\n- **Diapers**: 1-2 wet, 1+ black tarry meconium\n- **Alertness**: Brief alert periods (30-60 min total)\n\n### Your Body\n- **Bleeding**: Heavy, red (like a heavy period)\n- **Uterus**: Cramping as it contracts\n- **Breasts**: Producing colostrum (liquid gold!)\n- **Energy**: Exhausted but elated\n\n### Emotions\n- Joy and overwhelm\n- "Am I doing this right?"\n- Love at first sight (or not yet—both normal)',
                fontSize: 'base',
                textColor: '#164E63',
              },
            },
            {
              id: 'day1-timeline',
              type: 'process',
              props: {
                title: 'Your Day 1 Timeline',
                steps: [
                  {
                    id: 'hour-0',
                    title: 'Hour 0: Skin-to-Skin',
                    description: 'Immediate bonding. Baby on your chest. First breast crawl. Temperature regulation. Heart rate stabilization.',
                    icon: 'heart',
                  },
                  {
                    id: 'hour-1',
                    title: 'Hour 1: First Feed',
                    description: 'Colostrum: thick, yellow, antibody-rich. Just a few drops—perfect for baby\'s tiny stomach (size of a marble).',
                    icon: 'droplet',
                  },
                  {
                    id: 'hour-2',
                    title: 'Hour 2: Assessments',
                    description: 'APGAR scores, measurements, vitamin K shot, eye ointment. Baby remains with you during all procedures.',
                    icon: 'clipboard',
                  },
                  {
                    id: 'hour-6',
                    title: 'Hour 6: Recovery',
                    description: 'Rest when baby rests. Eat and hydrate. Begin breastfeeding on demand. Visitors welcome (if you want).',
                    icon: 'moon',
                  },
                  {
                    id: 'hour-24',
                    title: 'Hour 24: Day Complete',
                    description: 'You\'ve survived your first day! Baby has fed 8+ times. You\'re learning each other\'s cues. Tomorrow brings new discoveries.',
                    icon: 'star',
                  },
                ],
                layout: 'vertical',
                showProgress: true,
              },
            },
          ],
        },
        {
          id: 'section-day1-challenge',
          layout: 'single',
          blocks: [
            {
              id: 'day1-challenge',
              type: 'scenario',
              props: {
                title: 'Day 1 Challenge: The First Diaper Change',
                context: 'Your baby has just had their first meconium poop—sticky, black, tar-like. You\'re exhausted and a bit intimidated. How do you approach this first diaper change?',
                image: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=800',
                choices: [
                  {
                    id: 'choice-ask',
                    label: 'Ask the Nurse for Help',
                    description: 'You\'ve never done this before. Let a professional show you.',
                    icon: 'help-circle',
                    outcome: {
                      title: 'Smart Choice!',
                      content: 'There\'s no shame in learning! The nurse will:\n- Show you proper technique\n- Explain meconium (normal!)\n- Teach you to clean thoroughly\n- Build your confidence\n\n**Remember:** Every expert was once a beginner. Asking for help is wisdom, not weakness.',
                      nextScene: null,
                      points: 150,
                    },
                  },
                  {
                    id: 'choice-partner',
                    label: 'Tag-Team with Partner',
                    description: 'One of you handles the baby, one handles the cleaning',
                    icon: 'users',
                    outcome: {
                      title: 'Teamwork Makes It Work!',
                      content: 'Perfect approach! Two pairs of hands make everything easier:\n- One holds baby\'s legs up\n- One wipes and cleans\n- You learn together\n- Builds partnership from day one\n\n**Pro Tip:** This is great practice for the many diaper changes ahead!',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-solo',
                    label: 'Dive In and Figure It Out',
                    description: 'You\'re a parent now. Time to learn by doing.',
                    icon: 'zap',
                    outcome: {
                      title: 'Courageous Approach!',
                      content: 'You\'ve got this! Here\'s the technique:\n1. Lay baby on safe surface\n2. Unfasten diaper (hold legs up!)\n3. Wipe front to back (always!)\n4. Clean all creases\n5. New diaper underneath\n6. Fasten snugly\n\n**Don\'t worry if it\'s not perfect.** Baby won\'t mind, and you\'ll get faster with practice.',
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
        {
          id: 'section-day1-journal',
          layout: 'single',
          blocks: [
            {
              id: 'day1-journal',
              type: 'reflection',
              props: {
                prompt: 'Day 1 Reflection: What surprised you most about your first day? What are you most proud of? What questions do you have?',
                placeholder: 'Write your Day 1 journal entry...',
                backgroundColor: '#CFFAFE',
                textColor: '#164E63',
                required: true,
                minLength: 75,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Day 2',
        icon: 'arrow-right',
      },
    },

    // DAY 2: The Learning Curve
    {
      id: 'scene-day-2',
      type: 'exploration',
      description: 'Day 2: Getting to know each other',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #CFFAFE 0%, #A5F3FC 100%)',
      },
      sections: [
        {
          id: 'section-day2-hero',
          layout: 'single',
          blocks: [
            {
              id: 'day2-hero',
              type: 'hero',
              props: {
                title: 'Day 2: The Learning Curve',
                subtitle: 'Yesterday was survival. Today is about patterns. You\'re starting to read your baby\'s cues, and they\'re starting to read yours. The dance begins.',
                alignment: 'center',
                backgroundColor: '#CFFAFE',
                textColor: '#164E63',
                showBadge: true,
                badgeText: 'Day 2 of 7',
                badgeIcon: 'sunrise',
              },
            },
          ],
        },
        {
          id: 'section-day2-cues',
          layout: 'single',
          blocks: [
            {
              id: 'day2-cues-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'cue-hunger',
                    x: 40,
                    y: 35,
                    label: 'Hunger Cues',
                    content: '### Early Hunger Signs\n\n**Before Crying:**\n- 👅 Sticking out tongue\n- 👀 Rooting reflex (head turning)\n- 👄 Sucking on hands/fingers\n- 😮 Opening and closing mouth\n\n**Feed NOW!** Don\'t wait for crying—crying is a late hunger sign.',
                    icon: 'alert-circle',
                    color: '#F59E0B',
                  },
                  {
                    id: 'cue-tired',
                    x: 60,
                    y: 40,
                    label: 'Tiredness Signs',
                    content: '### "I Need Sleep" Signals\n\n**Early Signs:**\n- 😴 Yawning\n- 👀 Staring into space\n- 😕 Frowning\n- ✊ Clenched fists\n\n**Overtired Signs:**\n- 😫 Crying\n- 😠 Arching back\n- 👊 Flailing arms\n\n**Key:** Catch early signs for easier settling.',
                    icon: 'moon',
                    color: '#8B5CF6',
                  },
                  {
                    id: 'cue-overstimulated',
                    x: 50,
                    y: 55,
                    label: 'Overstimulation',
                    content: '### "Too Much!" Signs\n\n**Baby Needs Break:**\n- 🙈 Looking away\n- 😣 Grimacing\n- 🤢 Spitting up\n- 😫 Fussiness\n\n**Solution:**\n- Dim lights\n- Reduce noise\n- Remove toys/stimulation\n- Hold close and sway\n- White noise helps',
                    icon: 'alert-triangle',
                    color: '#EF4444',
                  },
                  {
                    id: 'cue-content',
                    x: 35,
                    y: 65,
                    label: 'Content Baby',
                    content: '### "I\'m Happy!" Signs\n\n**Relaxed State:**\n- 😊 Soft, relaxed face\n- ✋ Open hands\n- 🦶 Relaxed body\n- 👀 Engaged but calm\n\n**This is the ideal state for:**\n- Play and interaction\n- Tummy time\n- Bath time\n- Social connection',
                    icon: 'smile',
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
          id: 'section-day2-feeding',
          layout: 'single',
          blocks: [
            {
              id: 'day2-feeding-tabs',
              type: 'tabs',
              props: {
                style: 'underline',
                position: 'top',
                tabs: [
                  {
                    id: 'tab-frequency',
                    label: 'Feeding Frequency',
                    icon: 'clock',
                    content: '### Day 2 Feeding Reality\n\n**Expect:**\n- 8-12 feeds in 24 hours\n- Every 1-3 hours (no schedule yet!)\n- Cluster feeding in evening (normal!)\n- 10-45 minutes per feed\n\n**Why So Often?**\n- Tiny stomach (cherry size)\n- Digests breastmilk quickly\n- Building your supply\n- Comfort and bonding\n\n**Track:**\n- Time of each feed\n- Which breast (alternate)\n- Wet diapers (should increase)',
                  },
                  {
                    id: 'tab-milk',
                    label: 'Milk Transition',
                    icon: 'droplet',
                    content: '### Colostrum → Transitional Milk\n\n**Days 1-3:** Colostrum\n- Thick, yellow/gold\n- 5-7 ml per feed (teaspoons!)\n- Rich in antibodies\n- Perfect for newborn\n\n**Days 3-5:** Transitional\n- Thinner, whiter\n- Volume increases\n- May feel engorgement\n\n**Signs of Good Intake:**\n- 6+ wet diapers by day 6\n- Yellow seedy stools\n- Baby satisfied after feeds\n- Weight regain by day 10-14',
                  },
                  {
                    id: 'tab-latch',
                    label: 'Latch Check',
                    icon: 'check-circle',
                    content: '### Day 2 Latch Assessment\n\n**Signs of Good Latch:**\n- ✅ No pain (tugging okay, pinching not!)\n- ✅ Lips flanged out\n- ✅ More areola above than below\n- ✅ Chin touching breast\n- ✅ Rounded cheeks\n- ✅ Audible swallowing\n\n**If Painful:**\n1. Break suction (finger in corner)\n2. Reposition\n3. Wait for wider gape\n4. Try again\n\n**Get Help:** If still painful after 3 tries, call lactation consultant.',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-day2-sleep',
          layout: 'two-column',
          blocks: [
            {
              id: 'day2-sleep-text',
              type: 'text',
              props: {
                content: '## Day 2 Sleep Patterns\n\n### What\'s Normal:\n- **Total Sleep**: 16-18 hours\n- **Duration**: 1-3 hours at a time\n- **Day/Night Confusion**: Normal! Baby doesn\'t know the difference yet.\n\n### Safe Sleep Reminders:\n- Always on back\n- Flat, firm surface\n- No soft items in sleep space\n- Room-sharing (not bed-sharing)\n\n### Your Sleep:\n- Sleep when baby sleeps (really!)\n- Accept help for night feeds\n- Rest is recovery\n- Your body is healing',
                fontSize: 'base',
                textColor: '#164E63',
              },
            },
            {
              id: 'day2-sleep-audio',
              type: 'audio',
              props: {
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                title: 'Sleep Guidance Audio',
                description: 'A 5-minute guide to understanding newborn sleep and managing your rest',
                duration: '5:00',
                transcript: '[Transcript] Welcome to your Day 2 sleep guidance. Let\'s talk about what to expect tonight...',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Day 3',
        icon: 'arrow-right',
      },
    },

    // DAY 3: The Milk Comes In
    {
      id: 'scene-day-3',
      type: 'concept',
      description: 'Day 3: A turning point',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(59, 130, 246, 0.8)',
      },
      sections: [
        {
          id: 'section-day3-hero',
          layout: 'single',
          blocks: [
            {
              id: 'day3-hero',
              type: 'hero',
              props: {
                title: 'Day 3: The Milk Arrives',
                subtitle: 'Around day 3-5, your milk "comes in." Your breasts become fuller, heavier, and suddenly there\'s much more milk. This is a game-changer—and sometimes a challenge.',
                alignment: 'center',
                overlayOpacity: 0.6,
                showBadge: true,
                badgeText: 'Day 3 of 7',
                badgeIcon: 'sun',
              },
            },
          ],
        },
        {
          id: 'section-day3-engorgement',
          layout: 'single',
          blocks: [
            {
              id: 'day3-engorgement-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-signs',
                    frontContent: 'Signs of Engorgement',
                    frontImage: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=400',
                    backContent: '### What You\'ll Feel\n\n**Physical Signs:**\n- Breasts feel hard, like rocks\n- Skin feels tight and shiny\n- Breasts are warm to touch\n- Nipples may flatten\n- Pain or discomfort\n\n**Timing:** Usually days 3-5\n**Duration:** 24-48 hours if managed well',
                    color: '#3B82F6',
                  },
                  {
                    id: 'card-relief',
                    frontContent: 'Relief Strategies',
                    frontImage: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=400',
                    backContent: '### What Helps\n\n**Before Feeding:**\n- Warm compress/shower\n- Gentle massage\n- Hand express a little\n\n**After Feeding:**\n- Cold compress (20 min)\n- Cabbage leaves (yes, really!)\n- Supportive bra\n\n**Feed Frequently:** Every 2-3 hours',
                    color: '#10B981',
                  },
                  {
                    id: 'card-prevention',
                    frontContent: 'Prevention Tips',
                    frontImage: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Avoid Problems\n\n**Do:**\n- Feed on demand (8-12x/day)\n- Empty both breasts\n- Ensure good latch\n- Don\'t skip night feeds\n\n**Don\'t:**\n- Pump excessively (signals more milk!)\n- Wear tight bras\n- Go long stretches without feeding\n- Use heat for too long',
                    color: '#F59E0B',
                  },
                  {
                    id: 'card-warning',
                    frontContent: 'When to Call Doctor',
                    frontImage: 'https://images.unsplash.com/photo-1555252333-9f8e099c2a4e?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Red Flags\n\n**Call if you have:**\n- Fever over 100.4°F (38°C)\n- Red streaks on breast\n- Flu-like symptoms\n- Severe, unrelenting pain\n- Baby unable to latch at all\n\n**Could be:** Mastitis or infection\n**Need:** Medical attention promptly',
                    color: '#EF4444',
                  },
                ],
                layout: 'grid',
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-day3-scenario',
          layout: 'single',
          blocks: [
            {
              id: 'day3-scenario',
              type: 'scenario',
              props: {
                title: 'Day 3 Challenge: Baby Can\'t Latch',
                context: 'Your milk has come in and your breasts are rock hard. Your baby tries to latch but keeps slipping off your flattened nipple. They\'re crying, you\'re frustrated, and you\'re worried they\'re not eating. What do you do?',
                choices: [
                  {
                    id: 'choice-pump-feed',
                    label: 'Pump and Bottle Feed',
                    description: 'Pump milk and feed with bottle so baby eats',
                    icon: 'droplet',
                    outcome: {
                      title: 'Valid Option, But...',
                      content: 'This will get milk into baby, but it introduces a bottle which can cause nipple preference. **Better approach:** Soften the breast first, then try latching again. If you must pump, use a slow-flow nipple and try breastfeeding again later.',
                      nextScene: null,
                      points: 50,
                    },
                  },
                  {
                    id: 'choice-soften',
                    label: 'Soften & Relatch',
                    description: 'Hand express to soften areola, then try again',
                    icon: 'check-circle',
                    outcome: {
                      title: 'Perfect Solution!',
                      content: 'This is exactly right! Here\'s how:\n\n1. **Reverse pressure softening**: Press fingers around areola for 1-2 min\n2. **Hand express**: Just enough to soften the area\n3. **Try latching**: Baby can now get a deeper latch\n4. **Feed normally**: Milk flows, baby eats\n\n**Remember:** A softened areola makes all the difference!',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-wait',
                    label: 'Wait It Out',
                    description: 'The engorgement will pass; try again later',
                    icon: 'clock',
                    outcome: {
                      title: 'Risky Approach',
                      content: 'Waiting too long can lead to:\n- Dehydrated baby\n- Plugged ducts\n- Mastitis\n- Reduced milk supply\n\n**Better:** Take action to relieve pressure and feed baby. If baby won\'t latch after multiple tries, seek help from a lactation consultant.',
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
          id: 'section-day3-diapers',
          layout: 'single',
          blocks: [
            {
              id: 'day3-diapers-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'diaper-wet',
                    title: '💧 Wet Diapers: What to Expect',
                    content: '**Day 1:** 1-2 wet\n**Day 2:** 2-4 wet\n**Day 3:** 4-6 wet (increasing!)\n**Day 4+:** 6+ wet diapers\n\n**What counts:** At least the size of a silver dollar. Urine should be pale yellow. Dark urine = dehydration.',
                  },
                  {
                    id: 'diaper-poop',
                    title: '💩 Poop Progression',
                    content: '**Day 1-2:** Black, tarry meconium\n**Day 3-4:** Greenish-brown transitional\n**Day 5+:** Yellow, seedy, mustard-like\n\n**Frequency:** 3-4 times per day (or more!)\n**Consistency:** Soft to liquid (normal for breastfed)\n**Smell:** Sweet or mild (breastfed babies don\'t have smelly poop!)',
                  },
                  {
                    id: 'diaper-tracking',
                    title: '📊 Why Tracking Matters',
                    content: '**Diapers = Intake Indicator**\n\nCan\'t measure breastmilk intake directly, so we track output:\n\n- **Wet diapers** = hydration\n- **Poop diapers** = milk processing\n- **Both increasing** = good intake\n\n**Track in app or notebook:** Time, wet/poop, color. Bring to pediatrician visits!',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Day 4',
        icon: 'arrow-right',
      },
    },

    // DAY 4: Finding Your Rhythm
    {
      id: 'scene-day-4',
      type: 'exploration',
      description: 'Day 4: Patterns emerge',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #A5F3FC 0%, #67E8F9 100%)',
      },
      sections: [
        {
          id: 'section-day4-hero',
          layout: 'single',
          blocks: [
            {
              id: 'day4-hero',
              type: 'hero',
              props: {
                title: 'Day 4: Finding Rhythm',
                subtitle: 'You\'re four days in. The shock is wearing off, patterns are emerging, and you\'re becoming a team. Today is about building routines that work for your family.',
                alignment: 'center',
                backgroundColor: '#A5F3FC',
                textColor: '#164E63',
                showBadge: true,
                badgeText: 'Day 4 of 7',
                badgeIcon: 'sun',
              },
            },
          ],
        },
        {
          id: 'section-day4-routines',
          layout: 'single',
          blocks: [
            {
              id: 'day4-routines-process',
              type: 'process',
              props: {
                title: 'Building Daily Routines',
                steps: [
                  {
                    id: 'morning',
                    title: 'Morning Routine',
                    description: 'Wake up naturally with baby. First feed of the day. Diaper change and weigh-in. Fresh clothes for both of you. Breakfast and hydration. Morning nap together.',
                    icon: 'sunrise',
                  },
                  {
                    id: 'midday',
                    title: 'Midday Routine',
                    description: 'Feeds every 2-3 hours. Tummy time (1-2 min). Fresh air if possible. Lunch break for mom. Partner takes baby for bonding. Track diapers and feeds.',
                    icon: 'sun',
                  },
                  {
                    id: 'evening',
                    title: 'Evening Routine',
                    description: 'Cluster feeding begins (normal!). Bath time (if desired). Quiet environment. Dim lights. Skin-to-skin contact. Prepare for night (supplies ready).',
                    icon: 'sunset',
                  },
                  {
                    id: 'night',
                    title: 'Night Routine',
                    description: 'Feeds every 2-3 hours. Keep lights dim. Minimal stimulation. Change-feed-burp-sleep. Partner helps with diaper changes. Rest between feeds.',
                    icon: 'moon',
                  },
                ],
                layout: 'horizontal',
                showProgress: true,
              },
            },
          ],
        },
        {
          id: 'section-day4-care',
          layout: 'two-column',
          blocks: [
            {
              id: 'day4-care-text',
              type: 'text',
              props: {
                content: '## Baby Care Essentials\n\n### Umbilical Cord\n- Keep clean and dry\n- Fold diaper below cord\n- No tub baths yet (sponge baths only)\n- Falls off in 1-3 weeks\n\n### Skin Care\n- No soap needed (water only)\n- Dry skin is normal (newborn skin!)\n- No lotions needed\n- Cradle cap: gentle brushing\n\n### Nail Care\n- Trim when sleeping\n- Use baby clippers\n- Cut straight across\n- File sharp edges',
                fontSize: 'base',
                textColor: '#164E63',
              },
            },
            {
              id: 'day4-care-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Baby Care Basics',
                description: 'A 10-minute demonstration of essential baby care tasks',
                thumbnail: 'https://images.unsplash.com/photo-1519682577867-5e35bf6e4e4e?auto=format&fit=crop&q=80&w=800',
              },
            },
          ],
        },
        {
          id: 'section-day4-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'day4-reflection',
              type: 'reflection',
              props: {
                prompt: 'Day 4 Reflection: What routines are starting to work for you? What\'s still challenging? What support do you need?',
                placeholder: 'Write your Day 4 journal entry...',
                backgroundColor: '#CFFAFE',
                textColor: '#164E63',
                required: true,
                minLength: 75,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Day 5',
        icon: 'arrow-right',
      },
    },

    // DAY 5: Growth Spurt
    {
      id: 'scene-day-5',
      type: 'scenario',
      description: 'Day 5: The hungry day',
      background: {
        type: 'color',
        value: '#ECFEFF',
      },
      sections: [
        {
          id: 'section-day5-hero',
          layout: 'single',
          blocks: [
            {
              id: 'day5-hero',
              type: 'hero',
              props: {
                title: 'Day 5: The Growth Spurt',
                subtitle: 'Around day 5, babies often go through their first growth spurt. Suddenly, they want to feed constantly. You might feel like you\'re doing nothing but breastfeeding. This is normal—and temporary.',
                alignment: 'center',
                backgroundColor: '#ECFEFF',
                textColor: '#164E63',
                showBadge: true,
                badgeText: 'Day 5 of 7',
                badgeIcon: 'sun',
              },
            },
          ],
        },
        {
          id: 'section-day5-cluster',
          layout: 'single',
          blocks: [
            {
              id: 'day5-cluster-text',
              type: 'text',
              props: {
                content: '## Cluster Feeding: What You Need to Know\n\n### What Is It?\nWhen baby feeds very frequently (every 30-60 minutes) for several hours, usually in the evening. This is **normal newborn behavior**, not a sign of low supply.\n\n### Why It Happens:\n- **Growth spurt**: Baby needs more milk\n- **Supply building**: Frequent feeding increases your supply\n- **Comfort**: Baby seeks connection and soothing\n- **Fussy time**: Evening is common for newborn fussiness\n\n### How Long It Lasts:\nUsually 2-3 days, then returns to normal pattern. Growth spurts occur around days 5, 7-10, 2-3 weeks, 4-6 weeks, 3 months, 6 months.\n\n### What To Do:\n- **Feed on demand** (no schedule!)\n- **Rest and hydrate** between feeds\n- **Accept help** for household tasks\n- **Know it\'s temporary** (this too shall pass!)\n- **Trust your body** (it will make what baby needs)',
                fontSize: 'lg',
                textColor: '#164E63',
              },
            },
          ],
        },
        {
          id: 'section-day5-scenario',
          layout: 'single',
          blocks: [
            {
              id: 'day5-scenario',
              type: 'scenario',
              props: {
                title: 'Day 5 Challenge: The Never-Ending Feed',
                context: 'It\'s 6 PM. Your baby has been feeding almost constantly since 4 PM. Every time you think they\'re done, they root and cry for more. You\'re exhausted, your nipples are sore, and you\'re starting to worry something is wrong. What do you do?',
                choices: [
                  {
                    id: 'choice-supplement',
                    label: 'Give Formula Supplement',
                    description: 'Baby must be starving if they keep feeding',
                    icon: 'alert-circle',
                    outcome: {
                      title: 'Hold On!',
                      content: 'Before supplementing, consider:\n\n- Cluster feeding is **normal** at this age\n- Frequent feeding builds supply\n- Supplementing can reduce your milk production\n- Baby is getting enough if diapers are good\n\n**Check diapers:** 6+ wet, 3+ poop today? If yes, baby is getting enough! Continue feeding on demand.',
                      nextScene: null,
                      points: 25,
                    },
                  },
                  {
                    id: 'choice-continue',
                    label: 'Continue Feeding On Demand',
                    description: 'Trust the process and keep feeding',
                    icon: 'check-circle',
                    outcome: {
                      title: 'You\'ve Got This!',
                      content: 'This is exactly right! Here\'s support:\n\n- **Set up a feeding station**: Water, snacks, phone, remote\n- **Switch breasts frequently**: Give each a break\n- **Use different positions**: Football, side-lying, laid-back\n- **Partner support**: They bring everything to you\n- **This ends**: Usually by 9-10 PM, baby will sleep deeply\n\n**You\'re doing important work.** Your body is adjusting to baby\'s increased needs.',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-pump',
                    label: 'Pump to See How Much Milk',
                    description: 'Check if you\'re producing enough',
                    icon: 'help-circle',
                    outcome: {
                      title: 'Not Recommended',
                      content: 'Pump output doesn\'t equal feeding output:\n\n- Baby is more efficient than pump\n- Pump can\'t trigger let-down like baby does\n- This will only add to your stress\n\n**Better indicator:** Diaper count. 6+ wet, 3+ poop = good intake. Trust your baby, trust your body.',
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
          id: 'section-day5-selfcare',
          layout: 'single',
          blocks: [
            {
              id: 'day5-selfcare-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'selfcare-mom',
                    title: '💆 Mom\'s Self-Care During Growth Spurt',
                    content: '**Physical:**\n- Stay hydrated (drink at every feed)\n- Eat nutrient-dense snacks\n- Rest when baby rests\n- Warm baths between cluster sessions\n\n**Emotional:**\n- This is temporary (2-3 days)\n- You\'re not failing\n- Baby is growing (good thing!)\n- Ask for help and support',
                  },
                  {
                    id: 'selfcare-nipples',
                    title: '🩹 Nipple Care During Frequent Feeds',
                    content: '**Protect Your Nipples:**\n- Rotate positions (different pressure points)\n- Break suction gently with finger\n- Apply breast milk after feeds\n- Air dry nipples\n- Hydrogel pads between feeds\n- Lanolin if needed (safe for baby)\n\n**See LC if:** Pain persists beyond initial latch',
                  },
                  {
                    id: 'selfcare-partner',
                    title: '👨‍👩‍👧 Partner Support During Growth Spurt',
                    content: '**How Partners Can Help:**\n- Bring food and water to you\n- Burp baby between sides\n- Change diapers before feeds\n- Hold baby while you shower/eat\n- Take other children out\n- Remind you this is temporary\n- Tell you you\'re doing great',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Day 6',
        icon: 'arrow-right',
      },
    },

    // DAY 6: Almost There
    {
      id: 'scene-day-6',
      type: 'exploration',
      description: 'Day 6: Confidence grows',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #67E8F9 0%, #22D3EE 100%)',
      },
      sections: [
        {
          id: 'section-day6-hero',
          layout: 'single',
          blocks: [
            {
              id: 'day6-hero',
              type: 'hero',
              props: {
                title: 'Day 6: Finding Your Confidence',
                subtitle: 'Six days in. You\'ve fed, changed, soothed, and loved your baby through nearly a full week. The fog is lifting. You\'re becoming the parent your baby needs.',
                alignment: 'center',
                backgroundColor: '#67E8F9',
                textColor: '#164E63',
                showBadge: true,
                badgeText: 'Day 6 of 7',
                badgeIcon: 'sun',
              },
            },
          ],
        },
        {
          id: 'section-day6-milestones',
          layout: 'two-column',
          blocks: [
            {
              id: 'day6-milestones-text',
              type: 'text',
              props: {
                content: '## Week 1 Milestones\n\n### Baby\'s Achievements:\n- ✅ Regained birth weight (or close)\n- ✅ 6+ wet diapers daily\n- ✅ Yellow seedy stools\n- ✅ Periods of alertness\n- ✅ Recognizes your voice\n- ✅ Strong suck and swallow\n\n### Your Achievements:\n- ✅ Breastfeeding established\n- ✅ Reading baby\'s cues\n- ✅ Survived growth spurt\n- ✅ Found helpful routines\n- ✅ Built support network\n- ✅ Healed from birth',
                fontSize: 'base',
                textColor: '#164E63',
              },
            },
            {
              id: 'day6-milestones-checklist',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'check-pediatrician',
                    title: '📅 Week 1 Checkup',
                    content: '**When:** 3-5 days after birth\n**What to Expect:**\n- Weight check\n- Jaundice assessment\n- Feeding evaluation\n- Umbilical cord check\n- Questions answered\n\n**Bring:** Diaper log, feeding log, questions list',
                  },
                  {
                    id: 'check-warning',
                    title: '⚠️ Warning Signs to Know',
                    content: '**Call Doctor If Baby:**\n- Fewer than 6 wet diapers\n- No poop in 24 hours\n- Fever (100.4°F or higher)\n- Persistent vomiting\n- Lethargic or unresponsive\n- Difficulty breathing\n\n**Call Doctor If You:**\n- Heavy bleeding (soaking pad/hour)\n- Fever over 100.4°F\n- Severe headache\n- Red, painful breasts',
                  },
                ],
              },
            },
          ],
        },
        {
          id: 'section-day6-next',
          layout: 'single',
          blocks: [
            {
              id: 'day6-next-text',
              type: 'text',
              props: {
                content: '## Looking Ahead: Week 2 and Beyond\n\n### What Changes:\n- **More alert time**: Baby will be awake more\n- **Stronger cries**: You\'ll learn what they mean\n- **More interaction**: Smiles (reflex first, then real!)\n- **Better sleep**: Slightly longer stretches at night\n- **Tummy time**: Building neck strength\n\n### What Stays Same:\n- **Feeding on demand**: No schedule yet\n- **Night wakings**: Still every 2-3 hours\n- **Growth spurts**: More to come!\n- **Learning curve**: Every baby is different\n\n### Your Focus:\n- **Continue building confidence**\n- **Accept support and help**\n- **Trust your instincts**\n- **Enjoy the moments**',
                fontSize: 'lg',
                textColor: '#164E63',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Day 7',
        icon: 'arrow-right',
      },
    },

    // DAY 7: One Week Celebration
    {
      id: 'scene-day-7',
      type: 'summary',
      description: 'Day 7: Celebrate your first week',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
      },
      sections: [
        {
          id: 'section-day7-hero',
          layout: 'single',
          blocks: [
            {
              id: 'day7-hero',
              type: 'hero',
              props: {
                title: 'Day 7: One Week! 🎉',
                subtitle: 'You did it. Seven days of sleepless nights, endless feeds, steep learning curves, and profound love. Your baby is one week old, and you are one week into the most important job of your life.',
                alignment: 'center',
                showConfetti: true,
                showBadge: true,
                badgeText: 'Day 7 of 7 - Complete!',
                badgeIcon: 'award',
              },
            },
          ],
        },
        {
          id: 'section-day7-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'day7-reflection',
              type: 'reflection',
              props: {
                prompt: 'Week 1 Reflection: What surprised you most about this first week? What are you most proud of? What will you remember forever? What do you need help with going forward?',
                placeholder: 'Write your Week 1 reflection...',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                textColor: '#FFFFFF',
                required: true,
                minLength: 100,
              },
            },
          ],
        },
        {
          id: 'section-day7-summary',
          layout: 'single',
          blocks: [
            {
              id: 'day7-summary-text',
              type: 'text',
              props: {
                content: '## Your Week 1 Journey\n\n### Day 1: The Arrival\nYou met your baby, survived the first hours, and began the bond that will last a lifetime.\n\n### Day 2: The Learning\nYou started reading cues, understanding feeds, and finding your footing.\n\n### Day 3: The Milk\nYour body transformed, milk came in, and you navigated engorgement together.\n\n### Day 4: The Rhythm\nPatterns emerged, routines formed, and you found what works for your family.\n\n### Day 5: The Growth\nYou weathered the first growth spurt, feeding constantly and trusting your body.\n\n### Day 6: The Confidence\nYou recognized your achievements, checked milestones, and looked ahead.\n\n### Day 7: The Celebration\nYou completed your first week. You are a parent. You are amazing.\n\n---\n\n**Remember:** The days are long, but the years are short. Every challenge is temporary. Every moment is precious. You\'ve got this.',
                fontSize: 'lg',
                textColor: '#FFFFFF',
              },
            },
          ],
        },
        {
          id: 'section-day7-resources',
          layout: 'two-column',
          blocks: [
            {
              id: 'day7-resources-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'resource-tracking',
                    title: '📊 Download: Week 1 Tracker',
                    content: 'Complete tracking sheet for feeds, diapers, sleep, and milestones. Use for pediatrician visits.',
                  },
                  {
                    id: 'resource-week2',
                    title: '📅 Week 2 Preview Guide',
                    content: 'What to expect in week 2: developmental changes, sleep patterns, feeding evolution, and self-care.',
                  },
                  {
                    id: 'resource-support',
                    title: '🆘 Emergency Support List',
                    content: 'Important numbers: Pediatrician, lactation consultant, postpartum hotline, emergency services.',
                  },
                ],
              },
            },
            {
              id: 'day7-next-courses',
              type: 'text',
              props: {
                content: '## Continue Your Journey\n\n**Recommended Next:**\n\n1. **The 40-Day Recovery**\n   Deep dive into postpartum healing\n\n2. **Newborn Care Academy**\n   Advanced baby care skills\n\n3. **Mother\'s Healing Sanctuary**\n   Wellness and self-care\n\n4. **Mental Wellness Journey**\n   Emotional support toolkit',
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
    requiredScenes: ['scene-day-1', 'scene-day-3', 'scene-day-5', 'scene-day-7'],
    minimumProgress: 85,
    requireAllReflections: true,
    certificate: {
      title: 'First Week Survivor',
      description: 'Successfully completed the seven-day journey through your newborn\'s first week.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'beginner',
    duration: '60-75 minutes',
    category: 'newborn-care',
    tags: ['first-week', 'newborn', 'daily-guide', 'milestones', 'feeding', 'sleep'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default babysFirstWeekCourse;

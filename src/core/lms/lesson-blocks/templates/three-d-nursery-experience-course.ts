/**
 * Course 10: 3D Nursery Experience - An Interactive Environment
 * An immersive, interactive virtual nursery experience
 * Features: 3D-like room exploration, product guides, safety zones, organization systems
 */

import { InteractiveLesson } from '../scene-types';

export const threeDNurseryExperienceCourse: InteractiveLesson = {
  id: 'course-3d-nursery-experience',
  title: 'The Nursery Experience: Your Interactive Design Studio',
  description: 'Step into your virtual nursery and design the perfect space for your baby. Explore every corner, learn about safety, discover essential products, and create a room that\'s both beautiful and functional.',
  theme: {
    primaryColor: '#F59E0B',
    secondaryColor: '#10B981',
    backgroundColor: '#FFFBEB',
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
    // SCENE 1: Welcome to Your Virtual Nursery
    {
      id: 'scene-nursery-welcome',
      type: 'welcome',
      description: 'Enter your virtual nursery space',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(245, 158, 11, 0.75)',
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
                image: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
                title: 'Welcome to Your Nursery',
                subtitle: 'This isn\'t just a course—it\'s an experience. Step inside your virtual nursery and explore every detail. Click on objects to learn, discover safety zones, and design the perfect space for your little one.',
                alignment: 'center',
                overlayOpacity: 0.6,
                overlayColor: '#F59E0B',
                showBadge: true,
                badgeText: 'Interactive 3D Experience',
                badgeIcon: 'box',
              },
            },
          ],
        },
        {
          id: 'section-welcome-tour',
          layout: 'single',
          blocks: [
            {
              id: 'welcome-tour',
              type: 'process',
              props: {
                title: 'Your Nursery Tour Stops',
                steps: [
                  {
                    id: 'stop-sleep',
                    title: 'Sleep Zone',
                    description: 'The safest sleep environment: crib setup, mattress selection, sleep safety essentials, and creating the perfect sleep atmosphere.',
                    icon: 'moon',
                  },
                  {
                    id: 'stop-change',
                    title: 'Changing Station',
                    description: 'Everything you need for diaper changes: table setup, organization, safety considerations, and essential supplies.',
                    icon: 'repeat',
                  },
                  {
                    id: 'stop-feed',
                    title: 'Feeding Nook',
                    description: 'Your feeding sanctuary: comfortable seating, nursing essentials, bottle-feeding setup, and creating a calm atmosphere.',
                    icon: 'heart',
                  },
                  {
                    id: 'stop-storage',
                    title: 'Storage & Organization',
                    description: 'Keeping it all organized: clothing storage, toy rotation, supply management, and growth-friendly systems.',
                    icon: 'grid',
                  },
                  {
                    id: 'stop-safety',
                    title: 'Safety Inspection',
                    description: 'The final check: babyproofing essentials, hazard identification, safety product guide, and peace of mind.',
                    icon: 'shield',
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
        label: 'Enter the Nursery',
        icon: 'arrow-right',
      },
    },

    // SCENE 2: The Sleep Zone
    {
      id: 'scene-sleep-zone',
      type: 'exploration',
      description: 'Explore the sleep zone',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(99, 102, 241, 0.7)',
      },
      sections: [
        {
          id: 'section-sleep-hero',
          layout: 'single',
          blocks: [
            {
              id: 'sleep-hero',
              type: 'hero',
              props: {
                title: 'The Sleep Zone',
                subtitle: 'Click around the room to explore. Every item has a story, a safety consideration, and a purpose. Let\'s create the perfect sleep environment.',
                alignment: 'center',
                overlayOpacity: 0.5,
              },
            },
          ],
        },
        {
          id: 'section-sleep-explore',
          layout: 'single',
          blocks: [
            {
              id: 'sleep-explore-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-crib',
                    x: 35,
                    y: 45,
                    label: 'The Crib',
                    content: '### Safe Sleep Foundation\n\n**What to Look For:**\n- Slats no more than 2-3/8" apart\n- No drop-sides (banned since 2011)\n- Solid headboard and footboard\n- Adjustable mattress height\n- JPMA certification\n\n**Safety Rules:**\n- No pillows, blankets, or toys\n- Tight-fitting mattress\n- No bumpers (even "breathable" ones)\n- Place away from windows and cords\n\n**Cost Range:** $150-$1000+\n**Investment:** This is where baby spends most of their time!',
                    icon: 'box',
                    color: '#6366F1',
                  },
                  {
                    id: 'hotspot-mattress',
                    x: 35,
                    y: 60,
                    label: 'The Mattress',
                    content: '### The Sleep Surface\n\n**Firmness Test:**\nPress down firmly. Should snap back, not conform to your hand. Soft surfaces increase SIDS risk.\n\n**Types:**\n- **Innerspring**: Traditional, durable\n- **Foam**: Lightweight, less expensive\n- **Organic**: Natural materials, higher cost\n\n**Fit Test:**\n- No more than 2 fingers between mattress and crib\n- Should be difficult to push a sheet between\n\n**Budget Tip:** A $100 firm mattress is as safe as a $300 one!',
                    icon: 'layers',
                    color: '#8B5CF6',
                  },
                  {
                    id: 'hotspot-monitor',
                    x: 65,
                    y: 30,
                    label: 'Baby Monitor',
                    content: '### Your Eyes and Ears\n\n**Types:**\n- **Audio only**: Basic, affordable\n- **Video**: See baby from anywhere\n- **Movement**: Alerts if no movement detected\n- **Smart**: App-connected, analytics\n\n**Features to Consider:**\n- Range (especially for large homes)\n- Battery life\n- Night vision quality\n- Two-way audio\n- Temperature display\n\n**Placement:**\n- 3+ feet from crib\n- No cords within reach\n- Clear view of sleep area\n\n**Price Range:** $30-$300',
                    icon: 'video',
                    color: '#10B981',
                  },
                  {
                    id: 'hotspot-swaddle',
                    x: 75,
                    y: 55,
                    label: 'Sleep Wear',
                    content: '### Safe Sleep Attire\n\n**Options:**\n- **Swaddle**: For newborns who startle\n- **Sleep sack**: Wearable blanket\n- **Footed pajamas**: Warm and simple\n\n**Safety:**\n- No loose blankets in crib\n- Check for overheating (feel chest)\n- Stop swaddling when rolling (8 weeks)\n- Choose appropriate TOG rating\n\n**TOG Guide:**\n- 0.5 TOG: Warm rooms (75°F+)\n- 1.0 TOG: Normal rooms (68-74°F)\n- 2.5 TOG: Cool rooms (61-68°F)\n\n**Essential:** 3-5 sleep sacks',
                    icon: 'star',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-light',
                    x: 85,
                    y: 25,
                    label: 'Lighting',
                    content: '### Creating Sleep Atmosphere\n\n**Essential Lighting:**\n- **Blackout curtains**: Block all light\n- **Dim nightlight**: For night feeds\n- **Warm bulb**: Avoid blue light\n\n**Why It Matters:**\n- Darkness triggers melatonin\n- Helps establish day/night rhythm\n- Makes daytime naps easier\n\n**Products:**\n- Blackout curtains: $30-100\n- Dimmable lamp: $20-50\n- Hatch sound machine/light: $60\n\n**Pro Tip:** Red light preserves night vision and doesn\'t disrupt sleep hormones!',
                    icon: 'sun',
                    color: '#EC4899',
                  },
                ],
                showProgress: true,
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-sleep-scenario',
          layout: 'single',
          blocks: [
            {
              id: 'sleep-scenario',
              type: 'scenario',
              props: {
                title: 'Design Challenge: Budget Sleep Setup',
                context: 'You have $300 to spend on the entire sleep zone. What do you prioritize?',
                choices: [
                  {
                    id: 'choice-crib',
                    label: 'Quality Crib First',
                    description: 'Spend $200 on a safe, sturdy crib',
                    icon: 'box',
                    outcome: {
                      title: 'Solid Foundation!',
                      content: '**Budget Breakdown:**\n- Crib: $200\n- Mattress: $80\n- Fitted sheets (2): $20\n\n**What You\'d Skip:** Monitor, blackout curtains\n\n**Verdict:** Safe sleep surface is the priority. You can add monitor and curtains later. The crib and mattress are non-negotiable investments.\n\n**Alternative:** Consider a pack-and-play with bassinet insert ($100) as a temporary solution!',
                      nextScene: null,
                      points: 175,
                    },
                  },
                  {
                    id: 'choice-pack',
                    label: 'Pack-and-Play Solution',
                    description: 'Use a multi-function pack-and-play',
                    icon: 'check-circle',
                    outcome: {
                      title: 'Versatile Choice!',
                      content: '**Budget Breakdown:**\n- Pack-and-play with bassinet: $100\n- Quality mattress pad: $40\n- Sheets: $20\n- Video monitor: $100\n- Blackout curtains: $40\n\n**Why It Works:**\n- Safe sleep surface\n- Portable for travel\n- Includes changing station\n- Leaves budget for essentials\n\n**Upgrade Later:** Transition to crib when baby is older or budget allows.',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-monitor',
                    label: 'High-Tech Monitor First',
                    description: 'Invest in the best video monitor',
                    icon: 'video',
                    outcome: {
                      title: 'Risky Priority!',
                      content: '**Problem:** A $200 monitor doesn\'t provide a safe sleep surface!\n\n**Reality Check:**\n- Safe crib/mattress is ESSENTIAL\n- Monitor is CONVENIENT\n- You can hear baby cry without a monitor\n\n**Better Approach:** Prioritize safety first. A basic audio monitor ($30) works fine. Invest in the sleep environment before the tech.',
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
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Changing Station',
        icon: 'arrow-right',
      },
    },

    // SCENE 3: The Changing Station
    {
      id: 'scene-changing-station',
      type: 'exploration',
      description: 'Explore the changing area',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #FFFBEB 0%, #FEF3C7 100%)',
      },
      sections: [
        {
          id: 'section-change-hero',
          layout: 'single',
          blocks: [
            {
              id: 'change-hero',
              type: 'hero',
              props: {
                title: 'The Changing Station',
                subtitle: 'You\'ll change 2,000+ diapers here. Let\'s make it functional, organized, and safe. Every item should be within arm\'s reach.',
                alignment: 'center',
                backgroundColor: '#FFFBEB',
                textColor: '#78350F',
              },
            },
          ],
        },
        {
          id: 'section-change-explore',
          layout: 'single',
          blocks: [
            {
              id: 'change-explore-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-table',
                    x: 40,
                    y: 40,
                    label: 'Changing Table',
                    content: '### The Command Center\n\n**Options:**\n- **Dedicated changing table**: Built for purpose\n- **Dresser with pad**: More storage, multi-use\n- **Crib attachment**: Space-saving\n- **Floor pad**: Safest, cheapest\n\n**Safety Features:**\n- Safety strap (always use!)\n- Raised edges (4"+)\n- Sturdy construction\n- Non-toxic finish\n\n**Height:** Comfortable for your back\n\n**Budget Tip:** A dresser with changing pad saves money and lasts beyond the diaper years!',
                    icon: 'square',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-pad',
                    x: 40,
                    y: 55,
                    label: 'Changing Pad',
                    content: '### The Surface\n\n**Types:**\n- **Contoured**: Raised edges for safety\n- **Flat**: More space, less containment\n- **Wedge**: For reflux babies\n\n**Cover:**\n- 2-3 washable covers\n- Waterproof layer underneath\n- Quick-dry material\n\n**Safety:**\n- Never leave baby unattended\n- Keep one hand on baby always\n- Use strap even for newborns\n\n**Cleaning:** Wipe down after each change. Replace when worn.',
                    icon: 'layers',
                    color: '#10B981',
                  },
                  {
                    id: 'hotspot-supplies',
                    x: 60,
                    y: 35,
                    label: 'Supply Organization',
                    content: '### Everything Within Reach\n\n**Essential Supplies:**\n- Diapers (newborn size + size 1)\n- Wipes (unscented, water-based)\n- Diaper cream (zinc oxide)\n- Cotton balls/washcloths\n- Extra clothes\n- Trash bin nearby\n\n**Organization:**\n- Drawer dividers\n- Wall shelves\n- Caddy for portability\n- Labeled containers\n\n**Stock Up:** Keep 2-week supply on hand\n\n**Pro Tip:** Create "changing stations" in multiple rooms!',
                    icon: 'grid',
                    color: '#6366F1',
                  },
                  {
                    id: 'hotspot-diaper',
                    x: 25,
                    y: 50,
                    label: 'Diaper Pail',
                    content: '### Odor Control\n\n**Options:**\n- **Diaper pail**: Special liners, traps odor\n- **Regular trash**: Empty frequently\n- **Wet bag**: For cloth diapers\n\n**Features to Consider:**\n- Hands-free operation\n- Easy liner changes\n- Odor-locking design\n- Size (how many diapers?)\n\n**Reality:** All pails need regular emptying. No pail is magic!\n\n**Budget Tip:** A lidded trash can with baking soda works almost as well as expensive diaper pails.',
                    icon: 'trash-2',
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
          id: 'section-change-checklist',
          layout: 'single',
          blocks: [
            {
              id: 'change-checklist-tabs',
              type: 'tabs',
              props: {
                style: 'pills',
                position: 'left',
                tabs: [
                  {
                    id: 'tab-essentials',
                    label: 'Essential Items',
                    icon: 'check-circle',
                    content: '### Changing Station Must-Haves\n\n**The Basics:**\n- ✅ Changing pad with cover\n- ✅ Diapers (2-week supply)\n- ✅ Wipes (unscented)\n- ✅ Diaper cream\n- ✅ Hand sanitizer\n- ✅ Trash bin\n\n**Nice to Have:**\n- Diaper pail\n- Wipe warmer (not necessary!)\n- Changing table organizer\n- Wall art for distraction\n\n**Skip:**\n- Wipe warmer (unnecessary)\n- Fancy diaper pail (regular bin works)',
                  },
                  {
                    id: 'tab-setup',
                    label: 'Setup Guide',
                    icon: 'layout',
                    content: '### Step-by-Step Setup\n\n**1. Choose Location:**\n- Near water source\n- Good lighting\n- Temperature-controlled\n- Easy access from bedroom\n\n**2. Install Surface:**\n- Secure pad to table/dresser\n- Add waterproof layer\n- Top with washable cover\n\n**3. Stock Supplies:**\n- Diapers and wipes at hand\n- Cream and extras in drawer\n- Clothes within reach\n\n**4. Safety Check:**\n- Strap installed\n- No fall hazards\n- Everything within arm\'s reach',
                  },
                  {
                    id: 'tab-budget',
                    label: 'Budget Options',
                    icon: 'dollar-sign',
                    content: '### Changing Station on Any Budget\n\n**Minimal ($50):**\n- Floor changing pad: $20\n- Basic wipes: $5\n- Diapers: $25\n- Regular trash can: Free (repurpose)\n\n**Moderate ($150):**\n- Dresser + pad: $100\n- Diaper pail: $30\n- Organizers: $20\n\n**Full Setup ($300+):**\n- Dedicated changing table: $200\n- Diaper pail: $50\n- Decor and organization: $50\n\n**Remember:** Safety and function matter more than aesthetics!',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Feeding Nook',
        icon: 'arrow-right',
      },
    },

    // SCENE 4: The Feeding Nook
    {
      id: 'scene-feeding-nook',
      type: 'exploration',
      description: 'Explore the feeding area',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(236, 72, 153, 0.7)',
      },
      sections: [
        {
          id: 'section-feed-hero',
          layout: 'single',
          blocks: [
            {
              id: 'feed-hero',
              type: 'hero',
              props: {
                title: 'The Feeding Nook',
                subtitle: 'Whether breastfeeding or bottle-feeding, you\'ll spend many hours here. Let\'s create a comfortable, functional space that supports bonding and makes feeding easier.',
                alignment: 'center',
                overlayOpacity: 0.5,
              },
            },
          ],
        },
        {
          id: 'section-feed-explore',
          layout: 'single',
          blocks: [
            {
              id: 'feed-explore-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-chair',
                    x: 35,
                    y: 45,
                    label: 'Feeding Chair',
                    content: '### Your Throne\n\n**Options:**\n- **Glider/Rocker**: Smooth motion, calming\n- **Wingback**: Supportive, stylish\n- **Recliner**: Full comfort\n- **Regular chair**: Works fine!\n\n**Key Features:**\n- Arm support at right height\n- Good back support\n- Comfortable for long sessions\n- Easy to get in/out of\n\n**Test:** Sit for 30 minutes before buying!\n\n**Budget Tip:** A used glider is just as comfortable as new. Check Facebook Marketplace!',
                    icon: 'armchair',
                    color: '#EC4899',
                  },
                  {
                    id: 'hotspot-pillow',
                    x: 50,
                    y: 50,
                    label: 'Nursing Pillow',
                    content: '### Support for Baby and You\n\n**Types:**\n- **C-shaped**: Wraps around waist\n- **Wrap-around**: Full circle support\n- **Adjustable**: Customizable fit\n\n**Uses:**\n- Breastfeeding support\n- Bottle-feeding support\n- Tummy time prop\n- Baby lounger (supervised!)\n\n**Must-Have:** Reduces arm strain, helps with latch\n\n**Popular Brands:** Boppy ($30), My Brest Friend ($40)\n\n**Tip:** Get a second cover for washing!',
                    icon: 'box',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-table',
                    x: 70,
                    y: 40,
                    label: 'Side Table',
                    content: '### Your Supply Station\n\n**What Goes Here:**\n- Water bottle (always full!)\n- Healthy snacks\n- Phone and charger\n- Nursing pads\n- Lip balm\n- Burp cloths\n- Book/kindle\n\n**Why It Matters:**\nYou\'ll be stuck here for 20-45 minutes per feed. Everything you need should be within reach!\n\n**Ideal:** Table at arm\'s height with drawer for storage.',
                    icon: 'square',
                    color: '#10B981',
                  },
                  {
                    id: 'hotspot-feeding',
                    x: 25,
                    y: 55,
                    label: 'Feeding Supplies',
                    content: '### The Toolkit\n\n**For Breastfeeding:**\n- Nursing bras (3-5)\n- Nursing pads (washable/disposable)\n- Nipple cream (lanolin or alternative)\n- Breast pump (if needed)\n- Milk storage bags\n\n**For Bottle-Feeding:**\n- Bottles (4-6)\n- Nipples (various flow rates)\n- Bottle brush\n- Formula container\n- Bottle warmer (optional)\n\n**For Both:**\n- Burp cloths (lots!)\n- Bibs\n- Comfortable clothes',
                    icon: 'heart',
                    color: '#6366F1',
                  },
                  {
                    id: 'hotspot-light',
                    x: 80,
                    y: 30,
                    label: 'Ambient Lighting',
                    content: '### Setting the Mood\n\n**Why It Matters:**\n- Dim light for night feeds (don\'t wake baby fully!)\n- Warm light (no harsh overheads)\n- Adjustable brightness\n\n**Options:**\n- Dimmable lamp\n- Salt lamp (warm glow)\n- Smart bulb (app-controlled)\n- Hatch sound machine/light combo\n\n**Budget:** A simple dimmer switch or low-watt bulb works great!\n\n**Pro Tip:** Red light preserves night vision and doesn\'t signal "wake up" to baby\'s brain.',
                    icon: 'sun',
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
          id: 'section-feed-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'feed-reflection',
              type: 'reflection',
              props: {
                prompt: 'What feeding method are you planning? What does your ideal feeding space look like? What comfort items would make feeding sessions more enjoyable for you?',
                placeholder: 'Design your feeding nook...',
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                textColor: '#FFFFFF',
                required: true,
                minLength: 75,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Storage',
        icon: 'arrow-right',
      },
    },

    // SCENE 5: Storage & Organization
    {
      id: 'scene-storage-organization',
      type: 'concept',
      description: 'Organize everything',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
      },
      sections: [
        {
          id: 'section-storage-hero',
          layout: 'single',
          blocks: [
            {
              id: 'storage-hero',
              type: 'hero',
              props: {
                title: 'Storage & Organization',
                subtitle: 'Babies come with a surprising amount of stuff. Let\'s create systems that keep everything organized, accessible, and adaptable as your baby grows.',
                alignment: 'center',
                backgroundColor: '#FEF3C7',
                textColor: '#78350F',
              },
            },
          ],
        },
        {
          id: 'section-storage-zones',
          layout: 'single',
          blocks: [
            {
              id: 'storage-zones-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-clothes',
                    frontContent: 'Clothing Storage',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### The Clothing System\n\n**By Size:**\n- Newborn (up to 8 lbs)\n- 0-3 months\n- 3-6 months\n- 6-9 months\n- 9-12 months\n\n**By Type:**\n- Onesies/bodysuits\n- Sleepers\n- Pants/shorts\n- Outerwear\n- Special occasion\n\n**Organization Tips:**\n- Drawer dividers by size\n- Hanging organizers\n- Label everything\n- Store outgrown items immediately\n- Keep next 2 sizes accessible',
                    color: '#F59E0B',
                  },
                  {
                    id: 'card-gear',
                    frontContent: 'Baby Gear',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Equipment Storage\n\n**Daily Use (Accessible):**\n- Stroller\n- Car seat\n- Carrier/wrap\n- Bouncer/swing\n\n**Occasional Use (Stored):**\n- Bathtub\n- Play mat\n- Travel crib\n\n**Rotation System:**\n- Store items not currently used\n- Rotate toys monthly\n- Donate outgrown items\n\n**Tip:** Less is more. Babies don\'t need everything!',
                    color: '#10B981',
                  },
                  {
                    id: 'card-supplies',
                    frontContent: 'Daily Supplies',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Consumables Organization\n\n**Diapering:**\n- 2-week supply accessible\n- Backup stock in closet\n- Track usage for reordering\n\n**Feeding:**\n- Bottles and parts\n- Breast pump supplies\n- Formula/breast milk storage\n\n**Health:**\n- First aid kit\n- Medications\n- Thermometer\n- Nail clippers\n\n**Tip:** Create "stations" in multiple rooms with basics',
                    color: '#6366F1',
                  },
                  {
                    id: 'card-toys',
                    frontContent: 'Toys & Books',
                    frontImage: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Play Things\n\n**Rotation System:**\n- Keep 5-10 toys out\n- Store the rest\n- Rotate every 2-4 weeks\n- Keeps things "new"\n\n**Books:**\n- Accessible shelf\n- Board books at bottom\n- Read daily routine\n\n**Storage:**\n- Bins by type\n- Easy for baby to access\n- Easy to clean up\n\n**Reality:** Newborns don\'t need many toys. Simple is best!',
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
          id: 'section-storage-tips',
          layout: 'single',
          blocks: [
            {
              id: 'storage-tips-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'tip-vertical',
                    title: 'Vertical Space',
                    content: '**Use Wall Space:**\n- Floating shelves for books\n- Wall organizers for supplies\n- Hanging closet organizers\n- Over-door storage\n\n**Why It Works:**\nNurseries are often small. Going vertical maximizes floor space for play and movement.',
                  },
                  {
                    id: 'tip-labels',
                    title: 'Label Everything',
                    content: '**Why Labels Matter:**\n- Anyone can find things\n- Anyone can put things away\n- Maintains your system\n- Reduces mental load\n\n**How:**\n- Picture labels for visual learners\n- Clear bins show contents\n- Label maker is worth the investment',
                  },
                  {
                    id: 'tip-outgrown',
                    title: 'Handle Outgrown Items',
                    content: '**The System:**\n1. Designate "outgrown" bin\n2. When item doesn\'t fit, place in bin immediately\n3. Monthly: Sort bin into donate/store/sell\n4. Keep only sentimental favorites\n\n**Why It Matters:**\nPrevents clutter, helps others, keeps nursery functional.',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Safety',
        icon: 'arrow-right',
      },
    },

    // SCENE 6: Safety Inspection
    {
      id: 'scene-safety-inspection',
      type: 'exploration',
      description: 'Final safety check',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(220, 38, 38, 0.7)',
      },
      sections: [
        {
          id: 'section-safety-hero',
          layout: 'single',
          blocks: [
            {
              id: 'safety-hero',
              type: 'hero',
              props: {
                title: 'Safety Inspection',
                subtitle: 'Before baby arrives, let\'s conduct a thorough safety inspection. Click around to identify hazards and learn how to address them. Safety is non-negotiable.',
                alignment: 'center',
                overlayOpacity: 0.5,
              },
            },
          ],
        },
        {
          id: 'section-safety-explore',
          layout: 'single',
          blocks: [
            {
              id: 'safety-explore-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1586105251261-72a175b2d2e3?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-cords',
                    x: 75,
                    y: 30,
                    label: 'Cord Safety',
                    content: '### ⚠️ Major Hazard\n\n**Cord Dangers:**\n- Blind cords (strangulation risk)\n- Monitor cords\n- Lamp cords\n- Phone chargers\n\n**Solutions:**\n- Cordless blinds (best option)\n- Cord winders/ties\n- Keep all cords 3+ feet from crib\n- Secure cords to wall\n\n**Check:** Any cord within baby\'s reach must be secured or moved.',
                    icon: 'alert-triangle',
                    color: '#DC2626',
                  },
                  {
                    id: 'hotspot-furniture',
                    x: 35,
                    y: 50,
                    label: 'Furniture Anchoring',
                    content: '### ⚠️ Tip-Over Risk\n\n**What Needs Anchoring:**\n- Dressers\n- Bookshelves\n- Changing tables\n- TVs and stands\n- Any furniture over 30" tall\n\n**How to Anchor:**\n- Furniture straps (2 per item)\n- Wall anchors in studs\n- Check weight limits\n\n**Stat:** Every 30 minutes, a child visits ER from furniture tip-over.\n\n**Action:** Anchor EVERYTHING before baby can pull up (around 6 months).',
                    icon: 'alert-circle',
                    color: '#F59E0B',
                  },
                  {
                    id: 'hotspot-outlets',
                    x: 85,
                    y: 60,
                    label: 'Electrical Safety',
                    content: '### Outlet Protection\n\n**What to Do:**\n- Outlet covers on all unused outlets\n- Tamper-resistant outlets (built-in protection)\n- Power strip covers\n- Secure cords\n\n**Types of Covers:**\n- Plastic plugs (cheap, effective)\n- Sliding plate covers (permanent)\n- Box covers for power strips\n\n**Timeline:** Install before baby crawls (6-8 months).',
                    icon: 'zap',
                    color: '#6366F1',
                  },
                  {
                    id: 'hotspot-window',
                    x: 20,
                    y: 35,
                    label: 'Window Safety',
                    content: '### Fall Prevention\n\n**Window Guards:**\n- Install on all windows above ground floor\n- Quick-release for fire escape\n- Check local codes\n\n**Window Stops:**\n- Limit opening to 4 inches\n- Prevent falls\n\n**Furniture Placement:**\n- Keep furniture away from windows\n- No climbing access\n\n**Check:** Can baby reach any window? If yes, secure it.',
                    icon: 'shield',
                    color: '#10B981',
                  },
                  {
                    id: 'hotspot-floor',
                    x: 50,
                    y: 75,
                    label: 'Floor Level',
                    content: '### Ground-Level Hazards\n\n**What to Look For:**\n- Small objects (choking hazards)\n- Loose rugs (tripping)\n- Sharp corners\n- Electrical cords\n- Pet food/water bowls\n\n**Baby\'s Eye View:**\nGet on the floor! What do you see? What can you reach?\n\n**Regular Sweeps:**\nDaily check for small objects. Babies find everything!',
                    icon: 'eye',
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
          id: 'section-safety-checklist',
          layout: 'single',
          blocks: [
            {
              id: 'safety-checklist',
              type: 'text',
              props: {
                content: '## Final Safety Checklist\n\n### Before Baby Arrives:\n- [ ] Smoke and CO detectors installed and tested\n- [ ] Crib meets safety standards\n- [ ] Mattress fits tightly\n- [ ] All furniture anchored\n- [ ] Cordless blinds or secured cords\n- [ ] Outlet covers installed\n- [ ] First aid kit assembled\n- [ ] Emergency numbers posted\n\n### Before Baby Crawls (6-8 months):\n- [ ] Baby gates at stairs\n- [ ] Corner guards on sharp edges\n- [ ] Cabinet locks installed\n- [ ] Toilet locks\n- [ ] Small objects removed from floor\n- [ ] Houseplants checked for toxicity\n\n### Ongoing:\n- [ ] Regular floor sweeps for small objects\n- [ ] Check recalls on all baby products\n- [ ] Update safety as baby develops new skills',
                fontSize: 'base',
                textColor: '#FFFFFF',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Complete Experience',
        icon: 'award',
      },
    },

    // SCENE 7: Course Completion
    {
      id: 'scene-nursery-completion',
      type: 'summary',
      description: 'Your nursery is ready',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #F59E0B 0%, #10B981 100%)',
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
                title: 'Your Nursery Is Ready! 🏠',
                subtitle: 'You\'ve completed the 3D Nursery Experience. You\'ve explored every zone, learned about safety, discovered essential products, and designed a space that\'s both beautiful and functional.',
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
                content: '## Your Nursery Toolkit\n\n### 🛏️ Sleep Zone\nYou know how to create a safe sleep environment with the right crib, mattress, and atmosphere.\n\n### 🔄 Changing Station\nYou\'ve designed a functional, organized space for the thousands of diaper changes ahead.\n\n### 🍼 Feeding Nook\nYou\'ve created a comfortable sanctuary for bonding during feeds.\n\n### 📦 Storage & Organization\nYou have systems to keep everything organized and adaptable as baby grows.\n\n### 🛡️ Safety Inspection\nYou\'ve identified and addressed every hazard, creating a truly safe space.\n\n---\n\n**Remember:** The perfect nursery isn\'t about having everything—it\'s about having what you need, organized in a way that works for your family. You\'ve got this!',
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
                    id: 'resource-checklist',
                    title: '📋 Nursery Setup Checklist',
                    content: 'Complete printable checklist for setting up your nursery, from furniture to finishing touches.',
                  },
                  {
                    id: 'resource-budget',
                    title: '💰 Budget Planner',
                    content: 'Template for planning nursery purchases at any budget level, with cost ranges for each item.',
                  },
                  {
                    id: 'resource-safety',
                    title: '🛡️ Safety Inspection Form',
                    content: 'Printable form to conduct your own room-by-room safety inspection.',
                  },
                ],
              },
            },
            {
              id: 'completion-next',
              type: 'text',
              props: {
                content: '## Continue Your Journey\n\n**Recommended Next:**\n\n1. **Baby\'s First Week**\n   Day-by-day guidance\n\n2. **Newborn Care Academy**\n   Hands-on training\n\n3. **The First Night Home**\n   Immersive experience',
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
    requiredScenes: ['scene-nursery-welcome', 'scene-sleep-zone', 'scene-changing-station', 'scene-feeding-nook', 'scene-safety-inspection'],
    minimumProgress: 85,
    requireAllReflections: true,
    certificate: {
      title: 'Nursery Design Expert',
      description: 'Completed interactive training in nursery design, safety, and organization.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'beginner',
    duration: '50-65 minutes',
    category: 'nursery-design',
    tags: ['nursery', 'safety', 'organization', 'design', 'baby-gear', 'interactive'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default threeDNurseryExperienceCourse;

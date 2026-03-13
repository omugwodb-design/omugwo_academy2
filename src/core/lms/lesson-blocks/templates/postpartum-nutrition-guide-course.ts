/**
 * Course 7: Postpartum Nutrition Guide - A Culinary Experience
 * An immersive cooking and nutrition course for postpartum healing
 * Features: Recipe tutorials, meal planning, traditional healing foods, milk-boosting recipes
 */

import { InteractiveLesson } from '../scene-types';

export const postpartumNutritionGuideCourse: InteractiveLesson = {
  id: 'course-postpartum-nutrition',
  title: 'Nourishing Mother: A Postpartum Nutrition Journey',
  description: 'Discover the healing power of food in your postpartum recovery. Learn traditional recipes, modern nutrition science, and practical meal strategies to nourish yourself and your baby.',
  theme: {
    primaryColor: '#EA580C',
    secondaryColor: '#DC2626',
    backgroundColor: '#FFF7ED',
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
    // SCENE 1: The Nourishment Philosophy
    {
      id: 'scene-nourishment-intro',
      type: 'welcome',
      description: 'Welcome to your nourishment journey',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(234, 88, 12, 0.8)',
      },
      sections: [
        {
          id: 'section-intro-hero',
          layout: 'single',
          blocks: [
            {
              id: 'intro-hero',
              type: 'hero',
              props: {
                image: 'https://images.unsplash.com/photo-1498837167943-32f1de8a42?auto=format&fit=crop&q=80&w=1920',
                title: 'Food Is Your Medicine',
                subtitle: 'Your body has just completed the most demanding work of your life. Now it needs fuel to heal, recover, and if you\'re breastfeeding, produce the perfect food for your baby. This course transforms your kitchen into a healing sanctuary.',
                alignment: 'center',
                overlayOpacity: 0.6,
                overlayColor: '#EA580C',
                showBadge: true,
                badgeText: 'Culinary Healing Journey',
                badgeIcon: 'flame',
              },
            },
          ],
        },
        {
          id: 'section-intro-principles',
          layout: 'single',
          blocks: [
            {
              id: 'intro-principles',
              type: 'process',
              props: {
                title: 'The Postpartum Nutrition Principles',
                steps: [
                  {
                    id: 'principle-warm',
                    title: 'Warm & Cooked',
                    description: 'In many traditions, warm, cooked foods are preferred for postpartum. They\'re easier to digest, warming to the body, and nutrient-dense. Think soups, stews, and warm grains.',
                    icon: 'flame',
                  },
                  {
                    id: 'principle-nutrient',
                    title: 'Nutrient-Dense',
                    description: 'Every bite counts. Focus on foods packed with vitamins, minerals, and protein. Your body needs iron, calcium, zinc, omega-3s, and B vitamins for recovery and milk production.',
                    icon: 'star',
                  },
                  {
                    id: 'principle-hydrate',
                    title: 'Hydration First',
                    description: 'Breastfeeding requires 3-4 liters of fluid daily. Water, herbal teas, broths, and soups should be your constant companions. Dehydration affects milk supply and recovery.',
                    icon: 'droplet',
                  },
                  {
                    id: 'principle-tradition',
                    title: 'Traditional Wisdom',
                    description: 'Cultures worldwide have developed postpartum food traditions over millennia. From Chinese "month" soups to Nigerian pepper soup, these recipes have stood the test of time.',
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
          id: 'section-intro-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'intro-reflection',
              type: 'reflection',
              props: {
                prompt: 'What does nourishment mean to you? What foods make you feel healed and comforted? What are your current eating habits, and what would you like to change?',
                placeholder: 'Reflect on your relationship with food...',
                backgroundColor: '#FFEDD5',
                textColor: '#7C2D12',
                required: true,
                minLength: 75,
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Begin Cooking',
        icon: 'arrow-right',
      },
    },

    // SCENE 2: The First Week - Gentle Nourishment
    {
      id: 'scene-first-week-nutrition',
      type: 'exploration',
      description: 'Gentle foods for early recovery',
      background: {
        type: 'gradient',
        value: 'linear-gradient(180deg, #FFF7ED 0%, #FFEDD5 100%)',
      },
      sections: [
        {
          id: 'section-week1-hero',
          layout: 'single',
          blocks: [
            {
              id: 'week1-hero',
              type: 'hero',
              props: {
                title: 'Week 1: Gentle Beginnings',
                subtitle: 'Your body is in immediate recovery mode. Digestion may be slow, appetite may be unpredictable, and energy is low. This week is about gentle, easily digestible nourishment.',
                alignment: 'center',
                backgroundColor: '#FFF7ED',
                textColor: '#7C2D12',
              },
            },
          ],
        },
        {
          id: 'section-week1-foods',
          layout: 'single',
          blocks: [
            {
              id: 'week1-foods-tabs',
              type: 'tabs',
              props: {
                style: 'pills',
                position: 'left',
                tabs: [
                  {
                    id: 'tab-broths',
                    label: 'Healing Broths',
                    icon: 'soup',
                    content: '### Bone Broth: Liquid Gold\n\n**Why It Heals:**\n- Collagen for tissue repair\n- Gelatin for gut health\n- Minerals in easily absorbable form\n- Warmth and comfort\n\n**Basic Recipe:**\n```\n2 lbs beef or chicken bones\n1 onion, quartered\n2 carrots, chunked\n2 celery stalks\n2 tbsp apple cider vinegar\n12 cups water\n\nSimmer 12-24 hours. Strain. Sip warm throughout day.\n```\n\n**Variations:**\n- Ginger for warming\n- Turmeric for anti-inflammatory\n- Garlic for immune support',
                  },
                  {
                    id: 'tab-congee',
                    label: 'Rice Porridge',
                    icon: 'sun',
                    content: '### Congee: The Ultimate Comfort Food\n\n**Why It Heals:**\n- Extremely easy to digest\n- Hydrating\n- Warming\n- Customizable with healing add-ins\n\n**Basic Recipe:**\n```\n1 cup rice\n8 cups water or broth\n1 inch ginger, sliced\n\nSimmer 1-2 hours until creamy.\nAdd: shredded chicken, green onions, soft-boiled egg.\n```\n\n**Traditional Add-ins:**\n- Ginger (warming)\n- Red dates (blood building)\n- Goji berries (nourishing)\n- Sesame oil (flavor + healthy fats)',
                  },
                  {
                    id: 'tab-soups',
                    label: 'Healing Soups',
                    icon: 'heart',
                    content: '### Traditional Healing Soups\n\n**Chinese Chicken & Ginger Soup:**\n```\nWhole chicken, chopped\n2 inches ginger, sliced\n10 red dates\nGoji berries\n8 cups water\n\nSimmer 2 hours. Sip broth, eat chicken.\n```\n\n**Nigerian Pepper Soup:**\n```\n1 lb goat meat or fish\n2 tbsp ground pepper soup spice\n1 onion, blended\n2 cups water\n\nBoil meat with spices until tender.\n```\n\n**Mexican Caldo de Pollo:**\n```\nChicken pieces\nCarrots, zucchini, potatoes\nOnion, garlic, cilantro\nLime for serving\n\nSimmer until vegetables soft.\n```',
                  },
                  {
                    id: 'tab-teas',
                    label: 'Healing Teas',
                    icon: 'coffee',
                    content: '### Herbal Support\n\n**Red Raspberry Leaf Tea:**\n- Tones uterus\n- Rich in nutrients\n- Supports milk supply\n\n**Nettle Tea:**\n- Blood building\n- High in iron\n- Increases milk\n\n**Ginger Tea:**\n- Warming\n- Aids digestion\n- Anti-inflammatory\n\n**Fennel Tea:**\n- Digestive support\n- May increase milk supply\n- Pleasant taste\n\n**How to Prepare:**\nSteep 1-2 tsp dried herb in hot water 10-15 minutes. Drink 2-3 cups daily.',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-week1-recipe',
          layout: 'two-column',
          blocks: [
            {
              id: 'week1-recipe-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Healing Bone Broth Tutorial',
                description: 'Step-by-step guide to making nutrient-dense bone broth',
                thumbnail: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=800',
              },
            },
            {
              id: 'week1-recipe-tips',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'tip-appetite',
                    title: 'Low Appetite? Try This',
                    content: '**Small, Frequent Meals:**\n- Eat every 2-3 hours\n- Small portions (handful size)\n- Nutrient-dense snacks\n\n**Appetite Stimulators:**\n- Ginger tea before meals\n- Bitter greens\n- Fermented foods\n\n**Don\'t Force:**\nIt\'s normal to have low appetite. Focus on quality over quantity.',
                  },
                  {
                    id: 'tip-digestion',
                    title: 'Supporting Digestion',
                    content: '**Easy Digestion Tips:**\n- Cook all foods thoroughly\n- Avoid raw, cold foods\n- Chew well (even liquids!)\n- Eat slowly, without screens\n- Rest after eating\n\n**Digestive Aids:**\n- Ginger in tea or food\n- Fermented foods (miso, kimchi)\n- Bone broth\n- Warm water with lemon',
                  },
                ],
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Milk-Boosting',
        icon: 'arrow-right',
      },
    },

    // SCENE 3: Milk-Boosting Nutrition
    {
      id: 'scene-milk-boosting',
      type: 'concept',
      description: 'Foods to support lactation',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(220, 38, 38, 0.8)',
      },
      sections: [
        {
          id: 'section-milk-hero',
          layout: 'single',
          blocks: [
            {
              id: 'milk-hero',
              type: 'hero',
              props: {
                title: 'Foods for Milk Supply',
                subtitle: 'While the most important factor for milk supply is frequent feeding, certain foods have been used for centuries to support lactation. Let\'s explore galactagogues and nourishing foods.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-milk-galactagogues',
          layout: 'single',
          blocks: [
            {
              id: 'milk-galactagogues-hotspot',
              type: 'hotspot',
              props: {
                image: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=1920',
                hotspots: [
                  {
                    id: 'hotspot-oats',
                    x: 20,
                    y: 40,
                    label: 'Oats',
                    content: '### The Classic Galactagogue\n\n**Why It Works:**\n- Contains saponins (may support hormones)\n- Rich in iron (low iron = low supply)\n- Easy to digest\n- Comforting\n\n**How to Use:**\n- Oatmeal with dates and nuts\n- Homemade granola\n- Oat milk in smoothies\n- Oat cookies (lactation cookies!)\n\n**Daily:** 1-2 servings',
                    icon: 'sun',
                    color: '#EA580C',
                  },
                  {
                    id: 'hotspot-fenugreek',
                    x: 40,
                    y: 30,
                    label: 'Fenugreek',
                    content: '### Traditional Milk Booster\n\n**Why It Works:**\n- May stimulate sweat production (breasts are modified sweat glands)\n- Used for centuries in Ayurveda\n\n**Forms:**\n- Seeds (steep in tea)\n- Capsules (standardized)\n- Powder (add to food)\n\n**Caution:**\n- May cause gas in baby\n- Not for those with thyroid issues\n- Maple syrup smell is normal\n\n**Start:** Small amounts, increase gradually',
                    icon: 'leaf',
                    color: '#10B981',
                  },
                  {
                    id: 'hotspot-fennel',
                    x: 60,
                    y: 45,
                    label: 'Fennel',
                    content: '### Digestive & Lactation Support\n\n**Why It Works:**\n- Phytoestrogens\n- Reduces gas (for mom and baby!)\n- Traditional use in many cultures\n\n**How to Use:**\n- Fennel tea (seeds steeped)\n- Roasted fennel vegetable\n- Seeds in cooking\n- Fennel bulb in salads (cooked!)\n\n**Taste:** Licorice-like, pleasant',
                    icon: 'heart',
                    color: '#7C3AED',
                  },
                  {
                    id: 'hotspot-moringa',
                    x: 80,
                    y: 35,
                    label: 'Moringa',
                    content: '### Superfood for Milk\n\n**Why It Works:**\n- Studies show significant increase in supply\n- Extremely nutrient-dense\n- Rich in iron, calcium, vitamins\n\n**Forms:**\n- Fresh leaves (in soups)\n- Dried powder (smoothies)\n- Capsules\n\n**Traditional:** Used in Philippines, India\n\n**Daily:** 1-2 tsp powder or as directed',
                    icon: 'star',
                    color: '#059669',
                  },
                  {
                    id: 'hotspot-brewers',
                    x: 50,
                    y: 60,
                    label: 'Brewer\'s Yeast',
                    content: '### Nutritional Powerhouse\n\n**Why It Works:**\n- B vitamins for energy\n- Chromium for blood sugar\n- Protein and iron\n- Traditional lactation aid\n\n**How to Use:**\n- In smoothies (nutty flavor)\n- Lactation cookies\n- Sprinkled on food\n\n**Note:** Not the same as baking yeast!\n\n**Start:** 1-2 tbsp daily',
                    icon: 'zap',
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
          id: 'section-milk-recipes',
          layout: 'single',
          blocks: [
            {
              id: 'milk-recipes-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-smoothie',
                    frontContent: 'Lactation Smoothie',
                    frontImage: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Power Smoothie Recipe\n\n**Ingredients:**\n- 1 cup oat milk\n- 1 banana\n- 2 tbsp ground flaxseed\n- 2 tbsp brewer\'s yeast\n- 1 tbsp almond butter\n- 1 tbsp moringa powder (optional)\n- 1 date (for sweetness)\n\n**Instructions:**\nBlend until smooth. Drink warm or room temperature.\n\n**Best:** Morning or afternoon snack',
                    color: '#EA580C',
                  },
                  {
                    id: 'card-cookies',
                    frontContent: 'Lactation Cookies',
                    frontImage: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Oat & Flax Cookies\n\n**Ingredients:**\n- 1 cup oats\n- 1/2 cup flour\n- 1/4 cup ground flaxseed\n- 2 tbsp brewer\'s yeast\n- 1/4 cup coconut oil\n- 1/4 cup maple syrup\n- 1 egg\n- Dark chocolate chips\n\n**Instructions:**\nMix, form into cookies, bake 12 min at 350°F.\n\n**Enjoy:** 2-3 cookies daily',
                    color: '#DC2626',
                  },
                  {
                    id: 'card-oatmeal',
                    frontContent: 'Power Oatmeal',
                    frontImage: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Healing Oatmeal Bowl\n\n**Ingredients:**\n- 1/2 cup steel-cut oats\n- 1 cup water or milk\n- 2 tbsp ground flaxseed\n- 1 tbsp almond butter\n- 1/2 banana, sliced\n- 2 dates, chopped\n- Cinnamon\n\n**Instructions:**\nCook oats with liquid. Add toppings.\n\n**Daily:** Perfect breakfast',
                    color: '#F59E0B',
                  },
                  {
                    id: 'card-tea',
                    frontContent: 'Nursing Tea Blend',
                    frontImage: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Homemade Nursing Tea\n\n**Ingredients:**\n- 2 parts fennel seeds\n- 2 parts nettle leaf\n- 1 part fenugreek seeds\n- 1 part red raspberry leaf\n- 1 part lemon balm\n\n**Instructions:**\nSteep 1-2 tsp in hot water 15 min.\nStrain and enjoy.\n\n**Drink:** 3-4 cups daily',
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
          id: 'section-milk-scenario',
          layout: 'single',
          blocks: [
            {
              id: 'milk-scenario',
              type: 'scenario',
              props: {
                title: 'Scenario: Low Supply Anxiety',
                context: 'Your baby is 2 weeks old. You feel like your supply might be low because baby wants to feed constantly. A friend suggests trying fenugreek supplements. What do you do?',
                choices: [
                  {
                    id: 'choice-start',
                    label: 'Start Fenugreek Immediately',
                    description: 'Take the recommended dose right away',
                    icon: 'zap',
                    outcome: {
                      title: 'Proceed with Caution',
                      content: 'While fenugreek can help, starting supplements without understanding the situation has risks:\n\n**First, Assess:**\n- Is supply actually low? (Check diapers, weight gain)\n- Constant feeding is NORMAL at 2 weeks (growth spurt!)\n- Supplements aren\'t always the answer\n\n**Better Approach:** Verify low supply first, then try galactagogues if needed.',
                      nextScene: null,
                      points: 50,
                    },
                  },
                  {
                    id: 'choice-verify',
                    label: 'Verify Supply First',
                    description: 'Check diaper count and see a lactation consultant',
                    icon: 'check-circle',
                    outcome: {
                      title: 'Excellent Approach!',
                      content: 'This is the right first step:\n\n**Check:**\n- 6+ wet diapers daily? ✓\n- 3+ yellow poops? ✓\n- Baby gaining weight? ✓\n\n**If yes:** Supply is likely FINE. The constant feeding is normal newborn behavior.\n\n**If no:** Then consider galactagogues along with frequent feeding and pumping.',
                      nextScene: null,
                      points: 200,
                    },
                  },
                  {
                    id: 'choice-foods',
                    label: 'Focus on Lactation Foods',
                    description: 'Add oats, flax, and healthy fats to diet',
                    icon: 'heart',
                    outcome: {
                      title: 'Great Foundation!',
                      content: 'Food-based galactagogues are a gentle, safe approach:\n\n**Benefits:**\n- Nutritious regardless of supply\n- No side effects\n- Support overall health\n- Easy to incorporate\n\n**Add:**\n- Oatmeal breakfast\n- Flax in smoothies\n- Healthy fats (avocado, nuts)\n- Plenty of fluids\n\nThis supports your body whether supply is low or not!',
                      nextScene: null,
                      points: 175,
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
        label: 'Continue to Traditional Recipes',
        icon: 'arrow-right',
      },
    },

    // SCENE 4: Traditional Healing Recipes
    {
      id: 'scene-traditional-recipes',
      type: 'exploration',
      description: 'Wisdom from around the world',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #FFEDD5 0%, #FED7AA 100%)',
      },
      sections: [
        {
          id: 'section-traditional-hero',
          layout: 'single',
          blocks: [
            {
              id: 'traditional-hero',
              type: 'hero',
              props: {
                title: 'Traditional Healing Recipes',
                subtitle: 'Every culture has developed postpartum food traditions. These recipes have nourished mothers for generations. Let\'s explore wisdom from around the world.',
                alignment: 'center',
                backgroundColor: '#FFEDD5',
                textColor: '#7C2D12',
              },
            },
          ],
        },
        {
          id: 'section-traditional-recipes',
          layout: 'single',
          blocks: [
            {
              id: 'traditional-recipes-tabs',
              type: 'tabs',
              props: {
                style: 'underline',
                position: 'top',
                tabs: [
                  {
                    id: 'tab-chinese',
                    label: 'Chinese Traditions',
                    icon: 'sun',
                    content: '### Zuo Yue Zi (Sitting the Month)\n\n**Sesame Oil Chicken:**\n```\n1 whole chicken, cut\n1/4 cup sesame oil\n1/4 cup ginger, sliced\n10 cloves garlic\n1/4 cup rice wine\n\nHeat sesame oil, brown ginger and garlic.\nAdd chicken, brown.\nAdd wine and water.\nSimmer 45 minutes.\n```\n\n**Red Date Tea:**\n```\n10 red dates\n2 slices ginger\n4 cups water\n\nSimmer 30 minutes. Drink warm.\n```\n\n**Principles:** Warm foods, avoid cold, ginger and sesame oil for healing.',
                  },
                  {
                    id: 'tab-nigerian',
                    label: 'Nigerian Omugwo',
                    icon: 'heart',
                    content: '### Igbo Postpartum Traditions\n\n**Pepper Soup (Ofe Nsala):**\n```\n2 lbs catfish or goat meat\n2 tbsp ground crayfish\n2 tbsp uziza seeds, ground\n1 tbsp pepper soup spice\n1 onion, blended\nUtazi leaves\n\nBoil meat with spices.\nAdd fish last (cooks quickly).\nServe hot.\n```\n\n**Yam Porridge:**\n```\n2 lbs yam, cubed\nPalm oil\nCrayfish\nFish\nVegetables\n\nBoil yam until soft, mash slightly.\nAdd palm oil and seasonings.\n```\n\n**Principles:** Hot soups, spices for healing, protein-rich.',
                  },
                  {
                    id: 'tab-indian',
                    label: 'Indian Jaapa',
                    icon: 'star',
                    content: '### Ayurvedic Postpartum\n\n**Ghee Rice (Meetha Chawal):\n```\n1 cup rice\n2 tbsp ghee\n1/2 tsp turmeric\n1 inch ginger, grated\nJaggery to taste\n\nCook rice in ghee with turmeric.\nAdd jaggery and ginger.\n```\n\n**Panjiri:**\n```\n1 cup whole wheat flour\n1/2 cup ghee\n1/4 cup almonds, chopped\n2 tbsp poppy seeds\n2 tbsp fennel seeds\nJaggery\n\nRoast flour in ghee until golden.\nAdd nuts, seeds, jaggery.\nStore in jar, eat 2 tbsp daily.\n```\n\n**Principles:** Ghee for healing, warm spices, easily digestible.',
                  },
                  {
                    id: 'tab-mexican',
                    label: 'Mexican Cuarentena',
                    icon: 'flame',
                    content: '### La Cuarentena Traditions\n\n**Caldo de Res (Beef Soup):**\n```\n2 lbs beef shank\nCorn on cob, cut in rounds\nCarrots, zucchini, potatoes\nCabbage\nOnion, garlic, cilantro\nLime for serving\n\nSimmer beef 2 hours.\nAdd vegetables, cook until tender.\nServe with lime and corn tortillas.\n```\n\n**Atole de Avena:**\n```\n1/2 cup oats\n4 cups milk\nCinnamon stick\nPiloncillo or sugar\n\nBlend oats with some milk.\nCook with remaining milk and cinnamon.\nSweeten to taste.\n```\n\n**Principles:** Warm soups, avoid cold drinks, nourishing broths.',
                  },
                ],
                completionRequired: true,
              },
            },
          ],
        },
        {
          id: 'section-traditional-video',
          layout: 'single',
          blocks: [
            {
              id: 'traditional-video',
              type: 'video',
              props: {
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                title: 'Traditional Postpartum Recipes from Around the World',
                description: 'A cooking demonstration featuring healing recipes from multiple cultures',
                thumbnail: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=800',
              },
            },
          ],
        },
      ],
      navigation: {
        type: 'button',
        label: 'Continue to Meal Planning',
        icon: 'arrow-right',
      },
    },

    // SCENE 5: Practical Meal Planning
    {
      id: 'scene-meal-planning',
      type: 'concept',
      description: 'Make nutrition sustainable',
      background: {
        type: 'image',
        value: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=1920',
        overlay: true,
        overlayColor: 'rgba(234, 88, 12, 0.85)',
      },
      sections: [
        {
          id: 'section-planning-hero',
          layout: 'single',
          blocks: [
            {
              id: 'planning-hero',
              type: 'hero',
              props: {
                title: 'Making It Work',
                subtitle: 'Knowing what to eat is one thing. Actually eating it while caring for a newborn is another. Let\'s create sustainable strategies for nourishing yourself.',
                alignment: 'center',
                overlayOpacity: 0.6,
              },
            },
          ],
        },
        {
          id: 'section-planning-strategies',
          layout: 'single',
          blocks: [
            {
              id: 'planning-strategies-cards',
              type: 'flipCard',
              props: {
                cards: [
                  {
                    id: 'card-prep',
                    frontContent: 'Batch Cooking',
                    frontImage: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Cook Once, Eat Many Times\n\n**Before Baby:**\n- Freeze soups in individual portions\n- Make and freeze lactation cookies\n- Prep smoothie packs (freeze in bags)\n\n**Weekly:**\n- Cook one large pot of soup/stew\n- Make big batch of grains\n- Prepare overnight oats\n\n**Time Saver:** 2 hours of cooking = 1 week of meals',
                    color: '#EA580C',
                  },
                  {
                    id: 'card-station',
                    frontContent: 'Feeding Stations',
                    frontImage: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Eat While Baby Eats\n\n**Your Station Should Have:**\n- Water bottle (always full)\n- Healthy snacks (nuts, dried fruit)\n- Lactation cookies\n- Cut vegetables and hummus\n- Granola bars\n\n**Why:** You\'re sitting anyway—might as well nourish yourself!',
                    color: '#DC2626',
                  },
                  {
                    id: 'card-help',
                    frontContent: 'Accepting Help',
                    frontImage: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=400',
                    backContent: '### When People Ask "What Do You Need?"\n\n**Say:**\n- "Could you bring dinner Tuesday?"\n- "I\'d love some homemade soup."\n- "Can you pick up groceries for me?"\n- "Would you meal prep with me?"\n\n**Be Specific:**\nPeople want to help. Give them concrete ways.',
                    color: '#F59E0B',
                  },
                  {
                    id: 'card-simple',
                    frontContent: 'Keep It Simple',
                    frontImage: 'https://images.unsplash.com/photo-1498837167943-32f1de8a0a42?auto=format&fit=crop&q=80&w=400',
                    backContent: '### Simple Is Sufficient\n\n**Easy Wins:**\n- Rotisserie chicken + vegetables\n- Eggs any style + toast\n- Canned soup (look for low sodium)\n- Frozen vegetables (nutritious!)\n- Yogurt + fruit + granola\n\n**Not Every Meal Needs to Be Perfect**\nFed is best—for moms too!',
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
          id: 'section-planning-sample',
          layout: 'single',
          blocks: [
            {
              id: 'planning-sample',
              type: 'text',
              props: {
                content: '## Sample Day of Postpartum Eating\n\n### Morning (6-7 AM)\n- **Upon Waking:** Warm water with lemon\n- **Breakfast:** Oatmeal with dates, almond butter, flaxseed\n- **Drink:** Nursing tea or red raspberry leaf tea\n\n### Mid-Morning (9-10 AM)\n- **Snack:** Lactation smoothie OR 2 lactation cookies\n- **Drink:** Water (at every feeding!)\n\n### Lunch (12-1 PM)\n- **Main:** Healing soup (bone broth-based) with chicken and vegetables\n- **Side:** Brown rice or quinoa\n- **Drink:** Water or herbal tea\n\n### Afternoon (3-4 PM)\n- **Snack:** Handful of nuts + dried fruit OR yogurt with granola\n- **Drink:** Nursing tea\n\n### Dinner (6-7 PM)\n- **Main:** Protein (fish, chicken, or beans) with cooked vegetables\n- **Side:** Sweet potato or grains\n- **Drink:** Water\n\n### Evening (8-9 PM)\n- **Snack:** Warm milk with turmeric OR small bowl of congee\n- **Drink:** Chamomile tea (if not allergic)\n\n### Throughout the Day\n- **Water:** 3-4 liters total\n- **Feedings:** Eat during or after each feeding session\n- **Listen to your body:** Eat when hungry!',
                fontSize: 'base',
                textColor: '#FFFFFF',
              },
            },
          ],
        },
        {
          id: 'section-planning-reflection',
          layout: 'single',
          blocks: [
            {
              id: 'planning-reflection',
              type: 'reflection',
              props: {
                prompt: 'What meal planning strategies will work for your life? Who can help you with food preparation? What are your biggest barriers to eating well?',
                placeholder: 'Create your meal planning strategy...',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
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
        label: 'Complete Course',
        icon: 'award',
      },
    },

    // SCENE 6: Course Completion
    {
      id: 'scene-nutrition-completion',
      type: 'summary',
      description: 'Your nourishment journey continues',
      background: {
        type: 'gradient',
        value: 'linear-gradient(135deg, #EA580C 0%, #DC2626 100%)',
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
                title: 'You Are Nourished 🍲',
                subtitle: 'You\'ve completed the Postpartum Nutrition Guide. You now have the knowledge, recipes, and strategies to nourish yourself through recovery and beyond.',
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
                content: '## Your Nutrition Toolkit\n\n### 🥣 Healing Foods\nYou know which foods support recovery: broths, soups, warm grains, and gentle proteins.\n\n### 🍼 Milk-Boosting\nYou understand galactagogues and have recipes to support your supply.\n\n### 🌍 Traditional Wisdom\nYou\'ve learned from cultures worldwide, with recipes passed down through generations.\n\n### 📋 Practical Strategies\nYou have meal planning techniques to make nutrition sustainable.\n\n---\n\n**Remember:** You cannot pour from an empty cup. Nourishing yourself IS nourishing your baby. Every bite you take is an act of love for both of you.',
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
                    id: 'resource-recipes',
                    title: '📖 Complete Recipe Collection',
                    content: '50+ postpartum recipes organized by week and need. Includes traditional recipes, lactation recipes, and quick meals.',
                  },
                  {
                    id: 'resource-plan',
                    title: '📅 6-Week Meal Plan',
                    content: 'Complete meal plan for the first 6 weeks postpartum, with shopping lists and batch cooking guides.',
                  },
                  {
                    id: 'resource-shopping',
                    title: '🛒 Shopping Lists',
                    content: 'Printable shopping lists organized by category: pantry staples, weekly fresh items, and freezer essentials.',
                  },
                ],
              },
            },
            {
              id: 'completion-next',
              type: 'text',
              props: {
                content: '## Continue Your Journey\n\n**Recommended Next:**\n\n1. **Mother\'s Healing Sanctuary**\n   Holistic wellness practices\n\n2. **Mental Wellness Journey**\n   Emotional support toolkit\n\n3. **The 40-Day Recovery**\n   Cultural healing wisdom',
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
    requiredScenes: ['scene-nourishment-intro', 'scene-first-week-nutrition', 'scene-milk-boosting', 'scene-meal-planning'],
    minimumProgress: 80,
    requireAllReflections: true,
    certificate: {
      title: 'Postpartum Nutrition Specialist',
      description: 'Completed comprehensive training in postpartum nutrition, traditional healing foods, and meal planning.',
      issuer: 'Omugwo Academy',
    },
  },
  
  metadata: {
    difficulty: 'beginner',
    duration: '55-70 minutes',
    category: 'nutrition',
    tags: ['nutrition', 'cooking', 'lactation', 'traditional-foods', 'meal-planning', 'healing'],
    author: 'Dr. Megor, Omugwo Academy',
    version: '1.0.0',
    createdAt: '2026-03-12',
    updatedAt: '2026-03-12',
  },
};

export default postpartumNutritionGuideCourse;

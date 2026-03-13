/**
 * Course: Interactive Learning Blocks Showcase
 * Demonstrates all 10 new interactive block types in an engaging format
 * Features: FlashcardDeck, DragDropOrder, RatingScale, InteractiveMap, DrawingCanvas,
 *           CountdownTimer, StepperNavigation, InteractiveChart, WordSearch, ProgressTracker
 */

import { InteractiveLesson } from '../scene-types';

export const interactiveBlocksShowcaseCourse: InteractiveLesson = {
  id: 'course-interactive-blocks-showcase',
  title: 'Interactive Learning Blocks: A Hands-On Showcase',
  description: 'Explore 10 powerful interactive learning blocks through hands-on demonstrations. Master modern e-learning techniques with drag-and-drop, flashcards, ratings, maps, drawing, timers, and more.',
  theme: {
    primaryColor: '#6366f1',
    secondaryColor: '#8b5cf6',
    backgroundColor: '#faf5ff',
    fontFamily: 'Inter',
  },
  settings: {
    showGlobalProgress: true,
    allowSceneNavigation: true,
    showSceneMenu: true,
    navigationMode: 'free',
    showProgress: true,
  },
  
  scenes: [
    // Scene 1: Introduction with Hero
    {
      id: 'scene-intro',
      title: 'Welcome to Interactive Learning',
      transition: 'fade',
      sections: [
        {
          id: 'section-intro-hero',
          blocks: [
            {
              id: 'block-hero-intro',
              type: 'hero',
              props: {
                image: 'https://images.unsplash.com/photo-1516321318423-f06f85e824a8?w=1200',
                title: 'Interactive Learning Blocks',
                subtitle: 'Discover 10 powerful ways to engage your learners',
                height: 'large',
                alignment: 'center',
                overlayOpacity: 40,
              },
            },
          ],
        },
        {
          id: 'section-intro-content',
          background: { type: 'gradient', gradient: { type: 'linear', colors: ['#eef2ff', '#faf5ff'] } },
          blocks: [
            {
              id: 'block-intro-text',
              type: 'text',
              props: {
                content: '<p class="text-lg text-gray-700">In this course, you\'ll experience <strong>10 cutting-edge interactive blocks</strong> designed to transform passive learning into active engagement. Each block offers unique ways to present content, assess knowledge, and track progress.</p>',
                alignment: 'left',
              },
            },
            {
              id: 'block-intro-features',
              type: 'grid',
              props: {
                columns: 3,
                gap: 4,
              },
              children: [
                {
                  id: 'feature-1',
                  type: 'callout',
                  props: {
                    icon: 'Layers',
                    title: 'Flashcard Decks',
                    description: 'Spaced repetition learning',
                    variant: 'info',
                  },
                },
                {
                  id: 'feature-2',
                  type: 'callout',
                  props: {
                    icon: 'Move',
                    title: 'Drag & Drop',
                    description: 'Hands-on ordering exercises',
                    variant: 'success',
                  },
                },
                {
                  id: 'feature-3',
                  type: 'callout',
                  props: {
                    icon: 'Star',
                    title: 'Rating Scales',
                    description: 'Self-assessment tools',
                    variant: 'warning',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    
    // Scene 2: Flashcard Deck Demo
    {
      id: 'scene-flashcard-deck',
      title: 'Flashcard Deck: Spaced Repetition Learning',
      transition: { enter: 'slide-left', exit: 'slide-left', duration: 600 },
      sections: [
        {
          id: 'section-flashcard-intro',
          blocks: [
            {
              id: 'block-flashcard-heading',
              type: 'heading',
              props: {
                content: 'Flashcard Deck',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-flashcard-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Flashcard decks use spaced repetition to help learners memorize key concepts. Click each card to reveal the answer, then navigate through the deck.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-flashcard-demo',
          background: { type: 'solid', color: '#f5f3ff' },
          blocks: [
            {
              id: 'block-flashcard-demo',
              type: 'flashcardDeck',
              props: {
                title: 'Postpartum Care Key Terms',
                cards: [
                  {
                    id: 'card-1',
                    front: 'What is the "Golden Hour"?',
                    back: 'The first hour after birth, crucial for skin-to-skin contact and initiating breastfeeding.',
                    hint: 'Think about immediate bonding time',
                  },
                  {
                    id: 'card-2',
                    front: 'Define "Lochia"',
                    back: 'The vaginal discharge after giving birth, consisting of blood, mucus, and uterine tissue.',
                    hint: 'Normal postpartum bleeding',
                  },
                  {
                    id: 'card-3',
                    front: 'What is "Engorgement"?',
                    back: 'Swelling of breast tissue due to increased blood flow and milk accumulation.',
                    hint: 'Common breastfeeding challenge',
                  },
                  {
                    id: 'card-4',
                    front: 'What is the "Fourth Trimester"?',
                    back: 'The first 12 weeks after birth when babies still need womb-like conditions.',
                    hint: 'Adjustment period for newborns',
                  },
                  {
                    id: 'card-5',
                    front: 'Define "Colostrum"',
                    back: 'The first milk produced during pregnancy and the first few days after birth, rich in antibodies.',
                    hint: 'Liquid gold for newborns',
                  },
                ],
                showProgress: true,
                shuffleCards: false,
              },
            },
          ],
        },
      ],
    },
    
    // Scene 3: Drag & Drop Demo
    {
      id: 'scene-drag-drop',
      title: 'Drag & Drop: Interactive Ordering',
      transition: { enter: 'slide-right', exit: 'slide-right', duration: 600 },
      sections: [
        {
          id: 'section-dragdrop-intro',
          blocks: [
            {
              id: 'block-dragdrop-heading',
              type: 'heading',
              props: {
                content: 'Drag & Drop Ordering',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-dragdrop-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Drag and drop exercises help learners practice sequencing and ordering. Arrange the items in the correct order, then check your answer.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-dragdrop-demo',
          blocks: [
            {
              id: 'block-dragdrop-demo',
              type: 'dragDrop',
              props: {
                title: 'Order the Breastfeeding Steps',
                instructions: 'Drag the steps into the correct order for proper latching technique:',
                items: [
                  { id: 'step-1', content: 'Position baby tummy-to-tummy' },
                  { id: 'step-2', content: 'Support breast with C-hold' },
                  { id: 'step-3', content: 'Tickle baby\'s lips with nipple' },
                  { id: 'step-4', content: 'Wait for wide open mouth' },
                  { id: 'step-5', content: 'Bring baby quickly to breast' },
                  { id: 'step-6', content: 'Ensure lips are flanged outward' },
                ],
                correctOrder: ['step-1', 'step-2', 'step-3', 'step-4', 'step-5', 'step-6'],
                showFeedback: true,
              },
            },
          ],
        },
      ],
    },
    
    // Scene 4: Rating Scale Demo
    {
      id: 'scene-rating-scale',
      title: 'Rating Scale: Self-Assessment',
      transition: 'fade',
      sections: [
        {
          id: 'section-rating-intro',
          blocks: [
            {
              id: 'block-rating-heading',
              type: 'heading',
              props: {
                content: 'Rating Scales',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-rating-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Rating scales allow learners to self-assess their understanding or confidence levels. Choose from stars, numbers, faces, or Likert scales.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-rating-demos',
          blocks: [
            {
              id: 'block-rating-stars',
              type: 'ratingScale',
              props: {
                title: 'Confidence Check',
                question: 'How confident do you feel about recognizing postpartum warning signs?',
                scale: 5,
                type: 'stars',
                labels: { low: 'Not confident', high: 'Very confident' },
              },
            },
            {
              id: 'block-rating-faces',
              type: 'ratingScale',
              props: {
                title: 'Comfort Level',
                question: 'How comfortable are you with discussing mental health during postpartum?',
                scale: 5,
                type: 'faces',
                labels: { low: 'Uncomfortable', high: 'Very comfortable' },
              },
            },
            {
              id: 'block-rating-numbers',
              type: 'ratingScale',
              props: {
                title: 'Knowledge Assessment',
                question: 'Rate your understanding of newborn sleep patterns:',
                scale: 10,
                type: 'numbers',
                labels: { low: 'No knowledge', high: 'Expert level' },
              },
            },
          ],
        },
      ],
    },
    
    // Scene 5: Interactive Map Demo
    {
      id: 'scene-interactive-map',
      title: 'Interactive Map: Visual Exploration',
      transition: { enter: 'zoom-in', exit: 'zoom-out', duration: 500 },
      sections: [
        {
          id: 'section-map-intro',
          blocks: [
            {
              id: 'block-map-heading',
              type: 'heading',
              props: {
                content: 'Interactive Map',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-map-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Interactive maps let learners explore regions, anatomy, or any spatial content. Click on highlighted areas to reveal detailed information.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-map-demo',
          blocks: [
            {
              id: 'block-map-demo',
              type: 'interactiveMap',
              props: {
                title: 'Breast Anatomy for Lactation',
                image: 'https://images.unsplash.com/photo-1559757175-5700dde6753a?w=800',
                regions: [
                  {
                    id: 'region-1',
                    name: 'Milk Ducts',
                    x: 20,
                    y: 30,
                    width: 25,
                    height: 20,
                    content: 'Milk ducts carry milk from the lobules to the nipple. Blockages can cause mastitis.',
                  },
                  {
                    id: 'region-2',
                    name: 'Lobules',
                    x: 50,
                    y: 25,
                    width: 20,
                    height: 25,
                    content: 'Lobules are the milk-producing glands. They develop during pregnancy.',
                  },
                  {
                    id: 'region-3',
                    name: 'Areola',
                    x: 35,
                    y: 55,
                    width: 30,
                    height: 15,
                    content: 'The dark area around the nipple contains Montgomery glands that lubricate the nipple.',
                  },
                  {
                    id: 'region-4',
                    name: 'Nipple',
                    x: 42,
                    y: 70,
                    width: 16,
                    height: 12,
                    content: 'Multiple milk ducts open at the nipple. Proper latch includes the nipple and much of the areola.',
                  },
                ],
                showLabels: true,
              },
            },
          ],
        },
      ],
    },
    
    // Scene 6: Countdown Timer Demo
    {
      id: 'scene-countdown-timer',
      title: 'Countdown Timer: Timed Activities',
      transition: 'fade',
      sections: [
        {
          id: 'section-timer-intro',
          blocks: [
            {
              id: 'block-timer-heading',
              type: 'heading',
              props: {
                content: 'Countdown Timer',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-timer-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Countdown timers add urgency and structure to activities. Use them for timed quizzes, practice sessions, or guided exercises.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-timer-demo',
          background: { type: 'gradient', gradient: { type: 'linear', colors: ['#eff6ff', '#eef2ff'] } },
          blocks: [
            {
              id: 'block-timer-demo',
              type: 'countdownTimer',
              props: {
                title: 'Practice Session: Diaper Change',
                duration: 120,
                showProgressBar: true,
                autoStart: false,
                warningAt: 30,
              },
            },
            {
              id: 'block-timer-instructions',
              type: 'callout',
              props: {
                icon: 'Clock',
                title: 'Timed Practice',
                description: 'Try completing a diaper change within 2 minutes. This timer helps build confidence and efficiency.',
                variant: 'info',
              },
            },
          ],
        },
      ],
    },
    
    // Scene 7: Stepper Navigation Demo
    {
      id: 'scene-stepper-navigation',
      title: 'Stepper Navigation: Guided Progress',
      transition: { enter: 'slide-up', exit: 'slide-up', duration: 600 },
      sections: [
        {
          id: 'section-stepper-intro',
          blocks: [
            {
              id: 'block-stepper-heading',
              type: 'heading',
              props: {
                content: 'Stepper Navigation',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-stepper-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Stepper navigation guides learners through multi-step processes with clear progress indicators and optional descriptions.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-stepper-demo',
          blocks: [
            {
              id: 'block-stepper-demo',
              type: 'stepperNavigation',
              props: {
                title: 'Newborn Bath Steps',
                steps: [
                  {
                    id: 'step-1',
                    label: 'Gather Supplies',
                    description: 'Collect towel, soap, clean clothes, and have water at comfortable temperature.',
                    completed: true,
                  },
                  {
                    id: 'step-2',
                    label: 'Fill Tub',
                    description: 'Fill baby tub with 2-3 inches of warm water (90-100°F).',
                    completed: true,
                  },
                  {
                    id: 'step-3',
                    label: 'Undress Baby',
                    description: 'Remove clothing and diaper in a warm room.',
                    completed: false,
                  },
                  {
                    id: 'step-4',
                    label: 'Support & Wash',
                    description: 'Support head and gently wash body, saving diaper area for last.',
                    completed: false,
                  },
                  {
                    id: 'step-5',
                    label: 'Rinse & Wrap',
                    description: 'Rinse thoroughly and immediately wrap in warm towel.',
                    completed: false,
                  },
                ],
                activeStep: 2,
                allowSkip: false,
                showProgress: true,
              },
            },
          ],
        },
      ],
    },
    
    // Scene 8: Interactive Chart Demo
    {
      id: 'scene-interactive-chart',
      title: 'Interactive Chart: Data Visualization',
      transition: 'fade',
      sections: [
        {
          id: 'section-chart-intro',
          blocks: [
            {
              id: 'block-chart-heading',
              type: 'heading',
              props: {
                content: 'Interactive Charts',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-chart-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Interactive charts make data exploration engaging. Hover or click on chart elements to reveal detailed information.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-chart-demos',
          blocks: [
            {
              id: 'block-chart-bar',
              type: 'interactiveChart',
              props: {
                title: 'Postpartum Recovery Timeline',
                type: 'bar',
                data: [
                  { label: 'Week 1', value: 30, color: '#ef4444' },
                  { label: 'Week 2', value: 50, color: '#f59e0b' },
                  { label: 'Week 3', value: 65, color: '#10b981' },
                  { label: 'Week 4', value: 75, color: '#3b82f6' },
                  { label: 'Week 5', value: 85, color: '#6366f1' },
                  { label: 'Week 6', value: 95, color: '#8b5cf6' },
                ],
                showValues: true,
                showLegend: true,
                animated: true,
              },
            },
            {
              id: 'block-chart-pie',
              type: 'interactiveChart',
              props: {
                title: 'Common Postpartum Concerns',
                type: 'pie',
                data: [
                  { label: 'Sleep Issues', value: 35, color: '#6366f1' },
                  { label: 'Feeding Challenges', value: 25, color: '#8b5cf6' },
                  { label: 'Emotional Changes', value: 20, color: '#a78bfa' },
                  { label: 'Physical Recovery', value: 15, color: '#c4b5fd' },
                  { label: 'Other', value: 5, color: '#ddd6fe' },
                ],
                showValues: true,
                showLegend: true,
              },
            },
          ],
        },
      ],
    },
    
    // Scene 9: Word Search Demo
    {
      id: 'scene-word-search',
      title: 'Word Search: Gamified Learning',
      transition: { enter: 'slide-left', exit: 'slide-left', duration: 600 },
      sections: [
        {
          id: 'section-wordsearch-intro',
          blocks: [
            {
              id: 'block-wordsearch-heading',
              type: 'heading',
              props: {
                content: 'Word Search Puzzle',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-wordsearch-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Word searches make vocabulary learning fun. Click and drag to highlight words hidden in the grid.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-wordsearch-demo',
          background: { type: 'solid', color: '#f0fdfa' },
          blocks: [
            {
              id: 'block-wordsearch-demo',
              type: 'wordSearch',
              props: {
                title: 'Find the Postpartum Terms',
                grid: [
                  ['L', 'O', 'C', 'H', 'I', 'A', 'P', 'E', 'R', 'I'],
                  ['A', 'N', 'E', 'S', 'T', 'R', 'O', 'G', 'E', 'N'],
                  ['C', 'O', 'L', 'O', 'S', 'T', 'R', 'U', 'M', 'B'],
                  ['T', 'I', 'S', 'S', 'U', 'E', 'A', 'N', 'D', 'S'],
                  ['A', 'N', 'G', 'O', 'R', 'G', 'E', 'M', 'E', 'N'],
                  ['T', 'I', 'O', 'N', 'B', 'O', 'N', 'D', 'I', 'G'],
                  ['I', 'L', 'O', 'B', 'U', 'L', 'E', 'S', 'N', 'S'],
                  ['O', 'A', 'R', 'E', 'O', 'L', 'A', 'T', 'E', 'R'],
                  ['N', 'N', 'I', 'P', 'P', 'L', 'E', 'S', 'U', 'T'],
                ],
                words: ['LOCHIA', 'COLOSTRUM', 'ENGORGEMENT', 'LACTATION', 'LOBULES', 'AREOLA', 'NIPPLE'],
              },
            },
          ],
        },
      ],
    },
    
    // Scene 10: Progress Tracker Demo
    {
      id: 'scene-progress-tracker',
      title: 'Progress Tracker: Visual Progress',
      transition: 'fade',
      sections: [
        {
          id: 'section-progresstracker-intro',
          blocks: [
            {
              id: 'block-progresstracker-heading',
              type: 'heading',
              props: {
                content: 'Progress Tracker',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-progresstracker-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Progress trackers provide visual feedback on learning advancement. Display as linear bars, circular gauges, or step indicators.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-progresstracker-demos',
          blocks: [
            {
              id: 'block-progresstracker-linear',
              type: 'progressTracker',
              props: {
                title: 'Course Completion',
                totalSteps: 10,
                currentStep: 7,
                variant: 'linear',
                showPercentage: true,
                showLabels: true,
                labels: ['Start', 'Basics', 'Intermediate', 'Advanced', 'Complete'],
              },
            },
            {
              id: 'block-progresstracker-circular',
              type: 'progressTracker',
              props: {
                title: 'Module Progress',
                totalSteps: 5,
                currentStep: 3,
                variant: 'circular',
                showPercentage: true,
              },
            },
            {
              id: 'block-progresstracker-steps',
              type: 'progressTracker',
              props: {
                title: 'Lesson Steps',
                totalSteps: 6,
                currentStep: 4,
                variant: 'steps',
                showPercentage: false,
              },
            },
          ],
        },
      ],
    },
    
    // Scene 11: Drawing Canvas Demo
    {
      id: 'scene-drawing-canvas',
      title: 'Drawing Canvas: Creative Expression',
      transition: { enter: 'zoom-in', exit: 'zoom-out', duration: 500 },
      sections: [
        {
          id: 'section-drawing-intro',
          blocks: [
            {
              id: 'block-drawing-heading',
              type: 'heading',
              props: {
                content: 'Drawing Canvas',
                level: 2,
                alignment: 'center',
              },
            },
            {
              id: 'block-drawing-desc',
              type: 'text',
              props: {
                content: '<p class="text-gray-600 text-center max-w-2xl mx-auto">Drawing canvases allow learners to sketch, annotate, or express ideas visually. Perfect for diagrams, practice exercises, or creative activities.</p>',
                alignment: 'center',
              },
            },
          ],
        },
        {
          id: 'section-drawing-demo',
          blocks: [
            {
              id: 'block-drawing-demo',
              type: 'drawingCanvas',
              props: {
                title: 'Practice: Draw a Swaddle Fold',
                instructions: 'Use the canvas below to sketch how you would fold a swaddle. Practice the technique!',
                brushColors: ['#000000', '#6366f1', '#ef4444', '#10b981', '#f59e0b'],
                brushSizes: [2, 5, 10, 20],
                allowText: true,
                allowShapes: true,
              },
            },
          ],
        },
      ],
    },
    
    // Scene 12: Summary & Conclusion
    {
      id: 'scene-summary',
      title: 'Summary & Next Steps',
      transition: 'fade',
      sections: [
        {
          id: 'section-summary-hero',
          blocks: [
            {
              id: 'block-summary-hero',
              type: 'hero',
              props: {
                image: 'https://images.unsplash.com/photo-1522202176988-6624c1308e0b?w=1200',
                title: 'You\'ve Explored All 10 Blocks!',
                subtitle: 'Now you\'re ready to create engaging interactive lessons',
                height: 'medium',
                alignment: 'center',
                overlayOpacity: 50,
              },
            },
          ],
        },
        {
          id: 'section-summary-content',
          background: { type: 'gradient', gradient: { type: 'linear', colors: ['#faf5ff', '#fdf2f8'] } },
          blocks: [
            {
              id: 'block-summary-text',
              type: 'text',
              props: {
                content: '<p class="text-lg text-gray-700 mb-6">You\'ve experienced all 10 interactive learning blocks. Each block offers unique ways to engage learners, assess knowledge, and track progress.</p>',
                alignment: 'left',
              },
            },
            {
              id: 'block-summary-accordion',
              type: 'accordion',
              props: {
                items: [
                  {
                    id: 'item-1',
                    title: 'Assessment Blocks',
                    content: 'FlashcardDeck, DragDrop, WordSearch, RatingScale - Perfect for knowledge checks and self-assessment.',
                  },
                  {
                    id: 'item-2',
                    title: 'Visual Blocks',
                    content: 'InteractiveMap, InteractiveChart, DrawingCanvas - Engage visual learners with interactive content.',
                  },
                  {
                    id: 'item-3',
                    title: 'Navigation Blocks',
                    content: 'StepperNavigation, ProgressTracker, CountdownTimer - Guide learners through structured content.',
                  },
                ],
                allowMultiple: false,
                style: 'bordered',
              },
            },
            {
              id: 'block-summary-badge',
              type: 'badge',
              props: {
                title: 'Interactive Blocks Master',
                description: 'You have explored all 10 interactive learning blocks',
              },
            },
          ],
        },
      ],
    },
  ],
  
  metadata: {
    estimatedTime: 45,
    difficulty: 'beginner',
    category: 'demonstration',
    tags: ['interactive', 'blocks', 'showcase', 'e-learning'],
    author: 'Omugwo Academy',
    version: '1.0.0',
  },
};

export default interactiveBlocksShowcaseCourse;

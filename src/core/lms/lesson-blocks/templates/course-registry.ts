// Course Registry for Interactive Courses
// Register all 10 cinematic courses as templates

import { LessonTemplate, TemplateCategory, TemplateDifficulty, InteractivityLevel, ContentStyle } from '../../lesson-templates/types';
export type { LessonTemplate };

import { firstNightHomeCourse } from './first-night-home-course';
import { fortyDayRecoveryCourse } from './forty-day-recovery-course';
import { breastfeedingMasteryCourse } from './breastfeeding-mastery-course';
import { babysFirstWeekCourse } from './babys-first-week-course';
import { mothersHealingSanctuaryCourse } from './mothers-healing-sanctuary-course';
import { newbornCareAcademyCourse } from './newborn-care-academy-course';
import { postpartumNutritionGuideCourse } from './postpartum-nutrition-guide-course';
import { mentalWellnessJourneyCourse } from './mental-wellness-journey-course';
import { partnerSupportSystemCourse } from './partner-support-system-course';
import { threeDNurseryExperienceCourse } from './three-d-nursery-experience-course';
import { interactiveBlocksShowcaseCourse } from './interactive-blocks-showcase-course';

// Helper to convert InteractiveLesson to LessonTemplate
const convertToTemplate = (course: any, metadata: Partial<LessonTemplate['metadata']>): LessonTemplate => {
  return {
    metadata: {
      id: course.id,
      name: course.title,
      description: course.description || '',
      category: 'narrative' as TemplateCategory,
      difficulty: 'beginner' as TemplateDifficulty,
      interactivityLevel: 'high' as InteractivityLevel,
      contentStyle: 'storytelling' as ContentStyle,
      estimatedTime: course.metadata?.duration ? parseInt(course.metadata.duration) || 50 : 50,
      tags: course.metadata?.tags || [],
      featured: false,
      popular: false,
      version: course.metadata?.version || '1.0.0',
      createdAt: new Date(),
      updatedAt: new Date(),
      thumbnail: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&h=600&fit=crop',
      ...metadata,
    },
    blocks: [], // Interactive courses use scenes, not blocks
    components: [],
    capabilities: [
      { id: 'interactive-scenes', name: 'Scene-based Learning', description: 'Interactive cinematic experience with multiple scenes' },
      { id: 'multimedia', name: 'Rich Media Integration', description: 'Images, videos, and audio throughout' },
      { id: 'interactive-blocks', name: 'Interactive Components', description: 'Hotspots, scenarios, and interactive elements' },
    ],
    defaultSettings: {
      allowSkip: false,
      requireCompletion: true,
      trackProgress: true,
      enableDiscussion: false,
      enableNotes: true,
      enableBookmarks: true,
      showFeedback: true,
      showHints: true,
    },
    usageNotes: 'This is a full interactive course with multiple scenes. Best for comprehensive learning experiences.',
    customizationTips: [
      'Customize scenes to match your specific learning objectives',
      'Add interactive elements to increase engagement',
      'Adjust timing based on learner needs',
      'Include relevant multimedia resources',
    ],
    // Store the actual course data for template application
    courseData: course,
  } as LessonTemplate & { courseData: any };
};

// Register all courses as templates
export const INTERACTIVE_COURSE_TEMPLATES: Record<string, LessonTemplate> = {
  'first-night-home': convertToTemplate(firstNightHomeCourse, {
    name: 'The First Night Home: A New Parent\'s Journey',
    description: 'An immersive, interactive story guiding new parents through their first night at home with a newborn.',
    category: 'storytelling',
    interactivityLevel: 'high',
    contentStyle: 'storytelling',
    featured: true,
    popular: true,
    estimatedTime: 60,
    tags: ['parenting', 'storytelling', 'simulation', 'interactive', 'immersive'],
  }),
  
  'forty-day-recovery': convertToTemplate(fortyDayRecoveryCourse, {
    name: 'The Sacred 40 Days: Ancient Wisdom for Modern Recovery',
    description: 'Journey through time and cultures to discover the profound wisdom of the 40-day postpartum recovery period.',
    category: 'storytelling',
    interactivityLevel: 'high',
    contentStyle: 'wellness',
    featured: true,
    popular: true,
    estimatedTime: 80,
    tags: ['postpartum', 'recovery', 'tradition', 'healing', 'culture'],
  }),
  
  'breastfeeding-mastery': convertToTemplate(breastfeedingMasteryCourse, {
    name: 'Breastfeeding Mastery: A Complete Learning Journey',
    description: 'Master breastfeeding techniques, positions, and troubleshooting through interactive demonstrations and expert guidance.',
    category: 'interactive',
    interactivityLevel: 'high',
    contentStyle: 'instructional',
    featured: true,
    popular: true,
    estimatedTime: 80,
    tags: ['newborn-care', 'skills', 'training', 'baby-care', 'safety'],
  }),
  
  'babys-first-week': convertToTemplate(babysFirstWeekCourse, {
    name: 'Baby\'s First Week: The Essential Guide',
    description: 'Navigate the crucial first week with confidence through daily care routines, health monitoring, and bonding activities.',
    category: 'interactive',
    interactivityLevel: 'medium',
    contentStyle: 'instructional',
    featured: true,
    estimatedTime: 60,
    tags: ['newborn-care', 'first-week', 'daily-routine', 'health'],
  }),
  
  'mothers-healing-sanctuary': convertToTemplate(mothersHealingSanctuaryCourse, {
    name: 'Mother\'s Healing Sanctuary: A Postpartum Recovery Journey',
    description: 'A nurturing space for physical and emotional healing after childbirth, with gentle exercises and self-care practices.',
    category: 'storytelling',
    interactivityLevel: 'medium',
    contentStyle: 'wellness',
    featured: true,
    popular: true,
    estimatedTime: 65,
    tags: ['postpartum', 'healing', 'self-care', 'recovery', 'emotional-health'],
  }),
  
  'newborn-care-academy': convertToTemplate(newbornCareAcademyCourse, {
    name: 'Newborn Care Academy: Essential Skills for New Parents',
    description: 'Comprehensive training in diapering, bathing, soothing, and daily care routines with interactive practice scenarios.',
    category: 'interactive',
    interactivityLevel: 'high',
    contentStyle: 'instructional',
    featured: true,
    popular: true,
    estimatedTime: 80,
    tags: ['newborn-care', 'skills', 'training', 'baby-care', 'safety'],
  }),
  
  'postpartum-nutrition': convertToTemplate(postpartumNutritionGuideCourse, {
    name: 'Nourishing Mother: A Postpartum Nutrition Journey',
    description: 'Discover healing foods, milk-boosting nutrition, traditional recipes, and practical meal planning.',
    category: 'interactive',
    interactivityLevel: 'medium',
    contentStyle: 'instructional',
    featured: true,
    estimatedTime: 60,
    tags: ['nutrition', 'postpartum', 'healing', 'food', 'meal-planning'],
  }),
  
  'mental-wellness-journey': convertToTemplate(mentalWellnessJourneyCourse, {
    name: 'Mental Wellness Journey: Navigating Postpartum Emotions',
    description: 'Navigate your emotional landscape with coping strategies, support networks, and self-compassion.',
    category: 'storytelling',
    interactivityLevel: 'medium',
    contentStyle: 'wellness',
    featured: true,
    popular: true,
    estimatedTime: 65,
    tags: ['mental-health', 'emotions', 'support', 'wellness', 'self-care'],
  }),
  
  'partner-support-system': convertToTemplate(partnerSupportSystemCourse, {
    name: 'Partner Support System: Building Your Parenting Team',
    description: 'Strengthen your partnership with fair division of responsibilities, communication, and mutual support.',
    category: 'interactive',
    interactivityLevel: 'medium',
    contentStyle: 'collaborative',
    featured: true,
    estimatedTime: 50,
    tags: ['partner', 'relationship', 'teamwork', 'communication', 'support'],
  }),
  
  '3d-nursery-experience': convertToTemplate(threeDNurseryExperienceCourse, {
    name: 'The Nursery Experience: Your Interactive Design Studio',
    description: 'Step into your virtual nursery and design the perfect space with 3D-like exploration and expert guidance.',
    category: 'immersive',
    interactivityLevel: 'high',
    contentStyle: 'exploratory',
    featured: true,
    popular: true,
    estimatedTime: 55,
    tags: ['nursery', 'design', 'organization', 'safety', 'interactive'],
  }),
  
  'interactive-blocks-showcase': convertToTemplate(interactiveBlocksShowcaseCourse, {
    name: 'Interactive Learning Blocks Showcase',
    description: 'Explore 10 powerful interactive learning blocks through hands-on demonstrations. Master drag-and-drop, flashcards, ratings, maps, drawing, timers, and more.',
    category: 'interactive',
    interactivityLevel: 'high',
    contentStyle: 'exploratory',
    featured: true,
    popular: true,
    estimatedTime: 45,
    tags: ['interactive', 'blocks', 'showcase', 'e-learning', 'demonstration'],
  }),
};

// Export the actual courses for use in the viewer
export const INTERACTIVE_COURSES = {
  'first-night-home': firstNightHomeCourse,
  'forty-day-recovery': fortyDayRecoveryCourse,
  'breastfeeding-mastery': breastfeedingMasteryCourse,
  'babys-first-week': babysFirstWeekCourse,
  'mothers-healing-sanctuary': mothersHealingSanctuaryCourse,
  'newborn-care-academy': newbornCareAcademyCourse,
  'postpartum-nutrition': postpartumNutritionGuideCourse,
  'mental-wellness-journey': mentalWellnessJourneyCourse,
  'partner-support-system': partnerSupportSystemCourse,
  '3d-nursery-experience': threeDNurseryExperienceCourse,
  'interactive-blocks-showcase': interactiveBlocksShowcaseCourse,
};

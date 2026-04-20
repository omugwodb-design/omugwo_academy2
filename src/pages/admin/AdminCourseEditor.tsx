import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MDEditor from '@uiw/react-md-editor';
import {
  BookOpen, Save, X, Plus, MoveUp, MoveDown, Trash2,
  ChevronDown, ChevronRight, Video, FileText, HelpCircle,
  ClipboardList, GripVertical, Eye, EyeOff, Globe, Loader2,
  GraduationCap, Sparkles, Layers
} from 'lucide-react';
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { toast } from 'react-hot-toast';
import { MediaUpload } from '../../components/ui/MediaUpload';
import {
  getCourse, createCourse, updateCourse, publishCourse,
  getModules, createModule, updateModule, deleteModule, reorderModules,
  createLesson, updateLesson, deleteLesson, reorderLessons,
  getLearningPaths, getCourseLearningPaths, updateCourseLearningPaths
} from '../../core/lms/lms-service';
import { QuizBuilder } from './QuizBuilder';
import { LessonEditor as BlockLessonEditor } from '../../core/lms/lesson-blocks/LessonEditor';
import InteractiveLessonEditor from '../../core/lms/lesson-blocks/components/InteractiveLessonEditor';
import type { LessonContent } from '../../core/lms/lesson-blocks/types';
import type { InteractiveLesson } from '../../core/lms/lesson-blocks/scene-types';
import { supabase } from '../../lib/supabase';
import { COURSE_LAYOUT_TEMPLATES } from '../../core/sitebuilder/course-layout-templates';
import { useConfirm } from '../../hooks/useConfirm';

const LESSON_TYPES = [
  { value: 'video', label: 'Video', icon: Video },
  { value: 'text', label: 'Text/Article', icon: FileText },
  { value: 'quiz', label: 'Quiz', icon: HelpCircle },
  { value: 'assignment', label: 'Assignment', icon: ClipboardList },
  { value: 'pdf', label: 'PDF Resource', icon: FileText },
];

const toTitleCase = (value: string) => {
  if (!value) return value;
  return value
    .split('_')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
};

const getParsedContent = (content: any) => {
  if (!content) return {};
  if (typeof content === 'object') return content;
  try {
    return JSON.parse(content);
  } catch {
    return { body: content };
  }
};

// Sortable wrapper for drag-and-drop lessons
const SortableLessonItem: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : undefined,
  };
  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 flex items-center pl-3 cursor-grab active:cursor-grabbing" {...listeners}>
          <GripVertical className="w-3.5 h-3.5 text-gray-300 hover:text-gray-500" />
        </div>
        {children}
      </div>
    </div>
  );
};

export const AdminCourseEditor: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId?: string }>();
  const isEditing = !!courseId;

  // Course state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('49000');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('Beginner');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [isPublished, setIsPublished] = useState(false);
  const [instructorId, setInstructorId] = useState<string>('');
  const [tags, setTags] = useState('');
  const [instructors, setInstructors] = useState<{ id: string; name: string; email: string }[]>([]);
  const [showNewInstructorInput, setShowNewInstructorInput] = useState(false);
  const [newInstructorName, setNewInstructorName] = useState('');
  const [newInstructorEmail, setNewInstructorEmail] = useState('');
  const [isCreatingInstructor, setIsCreatingInstructor] = useState(false);
  const [availableLearningPaths, setAvailableLearningPaths] = useState<any[]>([]);
  const [selectedLearningPaths, setSelectedLearningPaths] = useState<string[]>([]);

  // Curriculum state
  const [modules, setModules] = useState<any[]>([]);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());
  const [editingLesson, setEditingLesson] = useState<string | null>(null);
  const [quizBuilderLesson, setQuizBuilderLesson] = useState<{ id: string; title: string } | null>(null);
  const [blockEditorLesson, setBlockEditorLesson] = useState<{ id: string; moduleId: string; title: string; content: any } | null>(null);
  const [interactiveEditorLesson, setInteractiveEditorLesson] = useState<{ id: string; moduleId: string; title: string; content: any } | null>(null);
  // UI state
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'curriculum'>('info');
  const { confirm, ConfirmDialog } = useConfirm();

  // DnD sensors for lesson drag-and-drop
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleLessonDragEnd = useCallback(async (event: DragEndEvent, moduleId: string) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const mod = modules.find(m => m.id === moduleId);
    if (!mod) return;

    const sortedLessons = [...(mod.lessons || [])].sort((a: any, b: any) => (a.order_index || 0) - (b.order_index || 0));
    const oldIndex = sortedLessons.findIndex((l: any) => l.id === active.id);
    const newIndex = sortedLessons.findIndex((l: any) => l.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = arrayMove(sortedLessons, oldIndex, newIndex).map((l: any, i: number) => ({ ...l, order_index: i }));
    setModules(prev => prev.map(m => m.id === moduleId ? { ...m, lessons: reordered } : m));

    try {
      await reorderLessons(reordered.map((l: any) => ({ id: l.id, order_index: l.order_index })));
    } catch {
      toast.error('Failed to reorder lessons');
    }
  }, [modules]);

  // Load course data if editing
  useEffect(() => {
    fetchInstructors();
    fetchLearningPaths();
    if (courseId) {
      loadCourse(courseId);
    }
  }, [courseId]);

  const fetchLearningPaths = async () => {
    try {
      const paths = await getLearningPaths({ active: true });
      setAvailableLearningPaths(paths);
    } catch (err) {
      console.error('Error fetching learning paths:', err);
    }
  };

  const fetchInstructors = async () => {
    try {
      // Get users with instructor, admin, or super_admin role directly from users table
      const { data, error } = await supabase
        .from('users')
        .select('id, full_name, email, role')
        .in('role', ['instructor', 'admin', 'super_admin'])
        .order('full_name', { ascending: true });
      
      if (error) throw error;
      // Map full_name to name for consistent interface
      setInstructors((data || []).map(u => ({ ...u, name: u.full_name })));
    } catch (err) {
      console.error('Error fetching instructors:', err);
    }
  };

  // Create new instructor on the fly
  const handleCreateInstructor = async () => {
    if (!newInstructorEmail || !newInstructorName) {
      toast.error('Please enter both name and email for the new instructor');
      return;
    }

    setIsCreatingInstructor(true);
    try {
      // Create user via API
      const response = await fetch('/api/admin-create-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newInstructorEmail,
          fullName: newInstructorName,
          role: 'instructor',
          sendInvite: true
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create instructor');
      }

      // Refresh instructors list
      await fetchInstructors();
      
      // Set the new instructor as selected
      if (result.data?.id) {
        setInstructorId(result.data.id);
      }

      // Reset form
      setNewInstructorName('');
      setNewInstructorEmail('');
      setShowNewInstructorInput(false);
      toast.success('Instructor created and invited successfully!');
    } catch (err) {
      console.error('Error creating instructor:', err);
      toast.error(err instanceof Error ? err.message : 'Failed to create instructor');
    } finally {
      setIsCreatingInstructor(false);
    }
  };

  const loadCourse = async (id: string) => {
    setIsLoading(true);
    try {
      const course = await getCourse(id);
      if (course) {
        setTitle(course.title || '');
        setDescription(course.description || '');
        setPrice(String(course.price || 0));
        setCategory(course.category || '');
        setLevel(toTitleCase(course.difficulty_level || 'beginner'));
        setThumbnailUrl(course.thumbnail_url || '');
        setIsPublished(course.is_published || false);
        setInstructorId(course.instructor_id || '');
        setTags(Array.isArray(course.tags) ? course.tags.join(', ') : (course.tags || ''));

        // Load course learning paths
        const currentPaths = await getCourseLearningPaths(id);
        setSelectedLearningPaths(currentPaths.map((p: any) => p.id));
      }
      const mods = await getModules(id);
      const parsedMods = mods?.map(m => ({
        ...m,
        lessons: m.lessons?.map((l: any) => ({
          ...l,
          content: getParsedContent(l.content)
        })) || []
      })) || [];
      setModules(parsedMods);
    } catch (err) {
      console.error('Error loading course:', err);
      toast.error('Failed to load course');
    } finally {
      setIsLoading(false);
    }
  };

  //  Save Course 
  const handleSave = async () => {
    if (!title) {
      toast.error('Please enter a course title');
      return;
    }
    setIsSaving(true);
    try {
      const courseData = { 
        title, 
        description, 
        price: parseFloat(price) || 0, 
        category, 
        difficulty_level: level.toLowerCase(), 
        thumbnail_url: thumbnailUrl, 
        instructor_id: instructorId || null,
        tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [])
      };

      if (isEditing && courseId) {
        // Update course
        await updateCourse(courseId, courseData);
        // Update learning paths
        await updateCourseLearningPaths(courseId, selectedLearningPaths);
        toast.success('Course updated!');
      } else {
        const course = await createCourse(courseData);
        
        // Update learning paths for new course
        await updateCourseLearningPaths(course.id, selectedLearningPaths);
        
        toast.success('Course created!');
        
        // Auto-create sales page for the new course
        await createCourseSalesPage(course.id, title, description, thumbnailUrl, parseFloat(price) || 0);
        
        // Add course to website menu
        await addCourseToMenu(course.id, title, category);
        
        navigate(`/admin/courses/${course.id}/edit`, { replace: true });
      }
    } catch (err) {
      console.error('Error saving course:', err);
      toast.error('Failed to save course');
    } finally {
      setIsSaving(false);
    }
  };

  // Auto-create course sales page
  const createCourseSalesPage = async (courseId: string, courseTitle: string, courseDesc: string, thumbnail: string, coursePrice: number) => {
    try {
      // Get site config
      const { data: config } = await supabase
        .from('site_config')
        .select('id')
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      
      if (!config) {
        console.error('No site config found');
        return;
      }

      // Get a course sales template
      const tpl = COURSE_LAYOUT_TEMPLATES.find((t: any) => t.id === 'course-luxury-layout') || 
                  COURSE_LAYOUT_TEMPLATES.find((t: any) => t.pageType === 'course_sales');

      // Create the sales page
      const { data: page, error } = await supabase
        .from('site_pages')
        .insert({
          site_id: config.id,
          title: `${courseTitle} - Course Details`,
          slug: `course-${courseId}`,
          page_type: 'course_sales',
          sort_order: 0,
          status: 'DRAFT',
          draft_blocks: (tpl?.blocks || []) as any,
          published_blocks: [],
          is_home_page: false,
          course_id: courseId,
          seo_title: `${courseTitle} | Omugwo Academy`,
          seo_description: courseDesc?.substring(0, 160) || `Learn ${courseTitle} at Omugwo Academy`,
          seo_image: thumbnail || null,
        })
        .select('*')
        .single();

      if (error) {
        console.error('Error creating sales page:', error);
        return;
      }

      toast.success('Course sales page created! You can edit it in the Website Builder.');
    } catch (err) {
      console.error('Error creating course sales page:', err);
    }
  };

  // Add course to website menu
  const addCourseToMenu = async (courseId: string, courseTitle: string, courseCategory: string) => {
    try {
      // First, try to find existing Courses parent menu
      const { data: existingMenu, error: menuError } = await supabase
        .from('site_menu_items')
        .select('*')
        .eq('menu_location', 'main')
        .is('parent_id', null)
        .order('sort_order', { ascending: true });

      if (menuError) {
        console.error('Error fetching menu:', menuError);
        return;
      }

      // Find courses parent menu
      let coursesParent = existingMenu?.find((item: any) => 
        item.label?.toLowerCase().includes('courses') || 
        item.url === '/courses' ||
        item.url === '/courses/'
      );

      // If no courses parent exists, create one
      if (!coursesParent) {
        const { data: newParent, error: parentError } = await supabase
          .from('site_menu_items')
          .insert({
            menu_location: 'main',
            parent_id: null,
            label: 'Courses',
            url: '/courses',
            sort_order: (existingMenu?.length || 0),
            is_external: false,
          })
          .select('*')
          .single();

        if (parentError) {
          console.error('Error creating courses menu:', parentError);
          return;
        }
        coursesParent = newParent;
      }

      // Now add the course as a child of the courses menu
      const { data: existingChildren, error: childrenError } = await supabase
        .from('site_menu_items')
        .select('*')
        .eq('parent_id', coursesParent.id);

      if (childrenError) {
        console.error('Error fetching menu children:', childrenError);
      }

      const { error: insertError } = await supabase
        .from('site_menu_items')
        .insert({
          menu_location: 'main',
          parent_id: coursesParent.id,
          label: courseTitle,
          url: `/courses/${courseId}`,
          sort_order: (existingChildren?.length || 0),
          is_external: false,
        });

      if (insertError) {
        console.error('Error adding course to menu:', insertError);
        toast.error('Course created but failed to add to menu');
      } else {
        toast.success('Course added to website menu');
      }
    } catch (err) {
      console.error('Error in addCourseToMenu:', err);
    }
  };

  const handlePublish = async () => {
    if (!courseId) return;
    try {
      await publishCourse(courseId);
      setIsPublished(true);
      toast.success('Course published!');
    } catch (err) {
      toast.error('Failed to publish');
    }
  };

  const handleStudentPreview = () => {
    if (!courseId) {
      toast.error('Please save the course first to preview it');
      return;
    }
    navigate(`/course-preview/${courseId}`);
  };

  //  Module CRUD 
  const handleAddModule = async () => {
    if (!courseId) {
      toast.error('Save the course first');
      return;
    }
    try {
      const mod = await createModule(courseId, `Module ${modules.length + 1}`, modules.length);
      setModules([...modules, { ...mod, lessons: [] }]);
      setExpandedModules(new Set([...expandedModules, mod.id]));
      toast.success('Module added');
    } catch (err) {
      toast.error('Failed to add module');
    }
  };

  const handleUpdateModule = async (moduleId: string, newTitle: string) => {
    try {
      await updateModule(moduleId, { title: newTitle });
      setModules(prev => prev.map(m => m.id === moduleId ? { ...m, title: newTitle } : m));
    } catch (err) {
      toast.error('Failed to update module');
    }
  };

  const handleDeleteModule = async (moduleId: string) => {
    const confirmed = await confirm({
      title: 'Delete Module',
      description: 'Are you sure you want to delete this module and all its lessons?',
      confirmText: 'Delete',
      danger: true,
    });
    if (!confirmed) return;
    try {
      await deleteModule(moduleId);
      setModules(prev => prev.filter(m => m.id !== moduleId));
      toast.success('Module deleted');
    } catch (err) {
      toast.error('Failed to delete module');
    }
  };

  const handleMoveModule = async (moduleId: string, direction: 'up' | 'down') => {
    const idx = modules.findIndex(m => m.id === moduleId);
    if ((direction === 'up' && idx === 0) || (direction === 'down' && idx === modules.length - 1)) return;
    const newModules = [...modules];
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    [newModules[idx], newModules[swapIdx]] = [newModules[swapIdx], newModules[idx]];
    const reordered = newModules.map((m, i) => ({ ...m, order_index: i }));
    setModules(reordered);
    try {
      await reorderModules(reordered.map(m => ({ id: m.id, order_index: m.order_index })));
    } catch (err) {
      toast.error('Failed to reorder');
    }
  };

  //  Lesson CRUD 
  const handleAddLesson = async (moduleId: string, type: string) => {
    const mod = modules.find(m => m.id === moduleId);
    if (!mod) return;
    const lessonCount = mod.lessons?.length || 0;
    try {
      const lesson = await createLesson(moduleId, {
        title: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Lesson`,
        type,
        order_index: lessonCount,
      });
      setModules(prev => prev.map(m =>
        m.id === moduleId ? { ...m, lessons: [...(m.lessons || []), lesson] } : m
      ));
      setEditingLesson(lesson.id);
      toast.success('Lesson added');
    } catch (err) {
      toast.error('Failed to add lesson');
    }
  };

  const handleUpdateLesson = async (lessonId: string, moduleId: string, updates: Record<string, any>) => {
    try {
      const payload = { ...updates };
      if (payload.content && typeof payload.content === 'object') {
        payload.content = JSON.stringify(payload.content);
      }
      const updated = await updateLesson(lessonId, payload);
      setModules(prev => prev.map(m =>
        m.id === moduleId
          ? { ...m, lessons: (m.lessons || []).map((l: any) => l.id === lessonId ? { ...l, ...updated, content: getParsedContent(updated.content) } : l) }
          : m
      ));
    } catch (err) {
      toast.error('Failed to update lesson');
    }
  };

  const handleDeleteLesson = async (lessonId: string, moduleId: string) => {
    const confirmed = await confirm({
      title: 'Delete Lesson',
      description: 'Are you sure you want to delete this lesson?',
      confirmText: 'Delete',
      danger: true,
    });
    if (!confirmed) return;
    try {
      await deleteLesson(lessonId);
      setModules(prev => prev.map(m =>
        m.id === moduleId
          ? { ...m, lessons: (m.lessons || []).filter((l: any) => l.id !== lessonId) }
          : m
      ));
      toast.success('Lesson deleted');
    } catch (err) {
      toast.error('Failed to delete lesson');
    }
  };

  const toggleModule = (moduleId: string) => {
    const next = new Set(expandedModules);
    if (next.has(moduleId)) next.delete(moduleId);
    else next.add(moduleId);
    setExpandedModules(next);
  };

  const getLessonIcon = (type: string) => {
    const found = LESSON_TYPES.find(t => t.value === type);
    return found ? found.icon : FileText;
  };

  //  Render 
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Top Bar */}
      <div className="sticky top-0 z-30 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-6 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/admin/courses')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-lg font-black text-gray-900 dark:text-white">{isEditing ? 'Edit Course' : 'Create Course'}</h1>
              {isPublished && <span className="text-xs text-green-600 font-medium">Published</span>}
            </div>
          </div>
          <div className="flex items-center gap-3">
            {isEditing && (
              <Button variant="outline" onClick={handleStudentPreview} leftIcon={<GraduationCap className="w-4 h-4" />}>
                Preview as Student
              </Button>
            )}
            {isEditing && !isPublished && (
              <Button variant="outline" onClick={handlePublish} leftIcon={<Globe className="w-4 h-4" />}>
                Publish
              </Button>
            )}
            <Button onClick={handleSave} isLoading={isSaving} leftIcon={<Save className="w-4 h-4" />}>
              {isEditing ? 'Save Changes' : 'Create Course'}
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 flex gap-6">
          <button
            onClick={() => setActiveTab('info')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'info' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
          >
            Course Info
          </button>
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'curriculum' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            disabled={!isEditing}
          >
            Curriculum {!isEditing && '(save first)'}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'info' ? (
          /*  Course Info Tab  */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Course Details</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                    <Input placeholder="e.g. Postpartum Recovery Masterclass" value={title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.currentTarget.value)} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                    <textarea
                      className="w-full h-32 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                      placeholder="What will students learn?"
                      value={description}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.currentTarget.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                      <Input placeholder="e.g. Health & Wellness" value={category} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCategory(e.currentTarget.value)} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Level</label>
                      <select
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 outline-none"
                        value={level}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setLevel(e.currentTarget.value)}
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Instructor</label>
                    {!showNewInstructorInput ? (
                      <div className="space-y-2">
                        <select
                          className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 outline-none"
                          value={instructorId}
                          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                            if (e.currentTarget.value === '__new__') {
                              setShowNewInstructorInput(true);
                              setInstructorId('');
                            } else {
                              setInstructorId(e.currentTarget.value);
                            }
                          }}
                        >
                          <option value="">Select Instructor</option>
                          {instructors.map((inst) => (
                            <option key={inst.id} value={inst.id}>
                              {inst.name || inst.email}
                            </option>
                          ))}
                          <option value="__new__">+ Create New Instructor</option>
                        </select>
                      </div>
                    ) : (
                      <div className="space-y-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">New Instructor</span>
                          <button
                            type="button"
                            onClick={() => {
                              setShowNewInstructorInput(false);
                              setNewInstructorName('');
                              setNewInstructorEmail('');
                            }}
                            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <input
                          type="text"
                          placeholder="Full Name"
                          value={newInstructorName}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewInstructorName(e.currentTarget.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                        />
                        <input
                          type="email"
                          placeholder="Email Address"
                          value={newInstructorEmail}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewInstructorEmail(e.currentTarget.value)}
                          className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                        />
                        <Button
                          type="button"
                          onClick={handleCreateInstructor}
                          disabled={isCreatingInstructor || !newInstructorName || !newInstructorEmail}
                          className="w-full"
                        >
                          {isCreatingInstructor ? 'Creating...' : 'Create & Select Instructor'}
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Course Thumbnail</label>
                    <MediaUpload
                      value={thumbnailUrl}
                      onChange={setThumbnailUrl}
                      bucket="assets"
                      folder="courses"
                      placeholder="Upload thumbnail (16:9 recommended)"
                      className="h-48"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tags (comma-separated)</label>
                    <Input 
                      placeholder="e.g. Wellness, Recovery, Business" 
                      value={tags} 
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTags(e.currentTarget.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-primary-600" />
                      Learning Paths
                    </label>
                    <div className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl space-y-2">
                      {availableLearningPaths.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {availableLearningPaths.map(path => (
                            <label key={path.id} className="flex items-center gap-3 p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors group">
                              <input 
                                type="checkbox" 
                                className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                checked={selectedLearningPaths.includes(path.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedLearningPaths([...selectedLearningPaths, path.id]);
                                  } else {
                                    setSelectedLearningPaths(selectedLearningPaths.filter(id => id !== path.id));
                                  }
                                }}
                              />
                              <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{path.title}</span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-gray-500 italic">No active learning paths found. Create one in the Learning Paths section.</p>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-wider">Assign this course to structured learning journeys</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Pricing & Stats</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Price (NGN)</label>
                    <Input type="number" placeholder="49000" value={price} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrice(e.currentTarget.value)} />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Status</h2>
                <div className={`flex items-center justify-between p-4 rounded-xl text-sm ${isPublished ? 'bg-green-50 text-green-800' : 'bg-yellow-50 text-yellow-800'}`}>
                  <div className="flex items-center gap-2">
                    {isPublished ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    <p>{isPublished ? 'Published' : 'Draft'}</p>
                  </div>
                </div>
              </Card>

              {isEditing && (
                <Card className="p-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Stats</h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Modules</span>
                      <span className="font-bold text-gray-900">{modules.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Lessons</span>
                      <span className="font-bold text-gray-900">{modules.reduce((sum, m) => sum + (m.lessons?.length || 0), 0)}</span>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        ) : (
          /*  Curriculum Tab  */
          <div className="max-w-4xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-gray-900 dark:text-white">Curriculum</h2>
              <Button onClick={handleAddModule} leftIcon={<Plus className="w-4 h-4" />}>
                Add Module
              </Button>
            </div>

            {modules.length === 0 ? (
              <Card className="p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No modules yet. Start building your curriculum.</p>
                <Button onClick={handleAddModule} leftIcon={<Plus className="w-4 h-4" />}>
                  Add First Module
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {modules.map((mod, modIdx) => (
                  <Card key={mod.id} className="overflow-hidden">
                    {/* Module Header */}
                    <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
                      <GripVertical className="w-4 h-4 text-gray-300 cursor-grab" />
                      <button onClick={() => toggleModule(mod.id)} className="p-1">
                        {expandedModules.has(mod.id) ? <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-500 dark:text-gray-400" />}
                      </button>
                      <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">M{modIdx + 1}</span>
                      <input
                        className="flex-1 bg-transparent font-bold text-gray-900 dark:text-gray-100 outline-none text-sm"
                        value={mod.title}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => { const val = e.currentTarget.value; setModules(prev => prev.map(m => m.id === mod.id ? { ...m, title: val } : m)); }}
                        onBlur={(e: React.FocusEvent<HTMLInputElement>) => handleUpdateModule(mod.id, e.currentTarget.value)}
                      />
                      <span className="text-xs text-gray-400 dark:text-gray-500">{mod.lessons?.length || 0} lessons</span>
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleMoveModule(mod.id, 'up')} className="p-1 hover:bg-gray-200 rounded" disabled={modIdx === 0}>
                          <MoveUp className="w-3.5 h-3.5 text-gray-400" />
                        </button>
                        <button onClick={() => handleMoveModule(mod.id, 'down')} className="p-1 hover:bg-gray-200 rounded" disabled={modIdx === modules.length - 1}>
                          <MoveDown className="w-3.5 h-3.5 text-gray-400" />
                        </button>
                        <button onClick={() => handleDeleteModule(mod.id)} className="p-1 hover:bg-red-50 rounded text-gray-400 hover:text-red-500">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Module Content */}
                    {expandedModules.has(mod.id) && (
                      <div className="p-4">
                        {/* Lessons List */}
                        {(mod.lessons || []).length > 0 ? (
                          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(event) => handleLessonDragEnd(event, mod.id)}>
                          <SortableContext items={(mod.lessons || []).sort((a: any, b: any) => (a.order_index || 0) - (b.order_index || 0)).map((l: any) => l.id)} strategy={verticalListSortingStrategy}>
                          <div className="space-y-2 mb-4">
                            {(mod.lessons || [])
                              .sort((a: any, b: any) => (a.order_index || 0) - (b.order_index || 0))
                              .map((lesson: any, lessonIdx: number) => {
                                const LessonIcon = getLessonIcon(lesson.type);
                                const isExpanded = editingLesson === lesson.id;
                                return (
                                  <SortableLessonItem key={lesson.id} id={lesson.id}>
                                  <div className="border border-gray-100 rounded-xl overflow-hidden">
                                    <div className="flex items-center gap-3 p-3 pl-10 hover:bg-gray-50 transition-colors">
                                      <LessonIcon className="w-4 h-4 text-gray-400" />
                                      <button onClick={() => setEditingLesson(isExpanded ? null : lesson.id)} className="flex-1 text-left text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white">
                                        {lesson.title}
                                      </button>
                                      <span className="text-[10px] font-medium text-gray-400 uppercase bg-gray-100 px-2 py-0.5 rounded">{lesson.type}</span>
                                      {lesson.duration_minutes && <span className="text-xs text-gray-400">{lesson.duration_minutes}m</span>}
                                      <button onClick={() => handleDeleteLesson(lesson.id, mod.id)} className="p-1 hover:bg-red-50 rounded text-gray-300 hover:text-red-500">
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>

                                    {/* Expanded Lesson Editor */}
                                    {isExpanded && (
                                      <div className="p-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 space-y-3">
                                        <div className="space-y-1">
                                          <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Lesson Title</label>
                                          <input
                                            className="w-full px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500"
                                            value={lesson.title}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => { const val = e.currentTarget.value; setModules(prev => prev.map(m =>
                                              m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, title: val } : l) } : m
                                            )); }}
                                            onBlur={(e: React.FocusEvent<HTMLInputElement>) => handleUpdateLesson(lesson.id, mod.id, { title: e.currentTarget.value })}
                                          />
                                        </div>
                                        {(lesson.type === 'video') && (
                                          <div className="space-y-1">
                                            <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Video URL</label>
                                            <input
                                              className="w-full px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500"
                                              placeholder="https://youtube.com/watch?v=..."
                                              value={lesson.video_url || ''}
                                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => { const val = e.currentTarget.value; setModules(prev => prev.map(m =>
                                                m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, video_url: val } : l) } : m
                                              )); }}
                                              onBlur={(e: React.FocusEvent<HTMLInputElement>) => handleUpdateLesson(lesson.id, mod.id, { video_url: e.currentTarget.value })}
                                            />
                                          </div>
                                        )}
                                        {/* Dual-Mode Lesson Editor — available for all lesson types */}
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                              {/* Standard Block Editor */}
                                              <div className="p-6 border border-dashed border-primary-200 dark:border-primary-900/50 rounded-xl bg-primary-50/50 dark:bg-primary-900/10 text-center hover:border-primary-400 dark:hover:border-primary-700 transition-all">
                                                <Layers className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                                                <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">Standard Editor</h4>
                                                <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                                                  Text, images, videos, callouts, and more with drag-and-drop.
                                                </p>
                                                <Button
                                                  size="sm"
                                                  variant="outline"
                                                  onClick={(e) => {
                                                    e.preventDefault();
                                                    setEditingLesson(null);
                                                    setBlockEditorLesson({ id: lesson.id, moduleId: mod.id, title: lesson.title, content: lesson.content });
                                                  }}
                                                >
                                                  Open Block Editor
                                                </Button>
                                              </div>
                                              {/* Interactive Lesson Studio */}
                                              <div className="p-6 border border-dashed border-purple-200 dark:border-purple-900/50 rounded-xl bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-900/10 dark:to-pink-900/10 text-center hover:border-purple-400 dark:hover:border-purple-700 transition-all">
                                                <Sparkles className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                                                <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">Interactive Studio</h4>
                                                <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                                                  Scene-based immersive lessons with backgrounds, transitions, and branching.
                                                </p>
                                                <Button
                                                  size="sm"
                                                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0"
                                                  onClick={(e) => {
                                                    e.preventDefault();
                                                    setEditingLesson(null);
                                                    setInteractiveEditorLesson({ id: lesson.id, moduleId: mod.id, title: lesson.title, content: lesson.content });
                                                  }}
                                                >
                                                  Open Interactive Studio
                                                </Button>
                                              </div>
                                            </div>
                                            {/* Simple markdown fallback — only for text/reflection lessons without block content */}
                                            {(lesson.type === 'text' || lesson.type === 'reflection') && !(typeof lesson.content === 'object' && lesson.content?.blocks) && (
                                            <details className="group">
                                              <summary className="cursor-pointer text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
                                                Or use simple markdown editor ↓
                                              </summary>
                                              <div className="mt-3 space-y-2">
                                                <div className="flex items-center justify-between">
                                                  <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Content (Markdown)</label>
                                                </div>
                                                <div data-color-mode="light" className="dark:hidden">
                                                  <MDEditor
                                                    value={typeof lesson.content === 'object' ? (lesson.content?.body || lesson.content?.prompt || '') : (lesson.content || '')}
                                                    onChange={(val) => {
                                                      const content = lesson.type === 'reflection' ? { prompt: val } : { body: val };
                                                      setModules(prev => prev.map(m =>
                                                        m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                      ));
                                                    }}
                                                    onBlur={(e: any) => {
                                                      const val = typeof lesson.content === 'object' ? (lesson.content?.body || lesson.content?.prompt || '') : (lesson.content || '');
                                                      const content = lesson.type === 'reflection' ? { prompt: val } : { body: val };
                                                      handleUpdateLesson(lesson.id, mod.id, { content });
                                                    }}
                                                    height={200}
                                                    preview="edit"
                                                  />
                                                </div>
                                                <div data-color-mode="dark" className="hidden dark:block">
                                                  <MDEditor
                                                    value={typeof lesson.content === 'object' ? (lesson.content?.body || lesson.content?.prompt || '') : (lesson.content || '')}
                                                    onChange={(val) => {
                                                      const content = lesson.type === 'reflection' ? { prompt: val } : { body: val };
                                                      setModules(prev => prev.map(m =>
                                                        m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                      ));
                                                    }}
                                                    height={200}
                                                    preview="edit"
                                                    style={{ backgroundColor: '#09090b' }}
                                                  />
                                                </div>
                                              </div>
                                            </details>
                                            )}
                                          </div>
                                        {(lesson.type === 'pdf') && (
                                          <div className="space-y-4">
                                            <div className="space-y-1">
                                              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">PDF Document</label>
                                              <MediaUpload
                                                value={typeof lesson.content === 'object' ? lesson.content?.url : lesson.content || ''}
                                                onChange={(url) => {
                                                  const content = { url, title: lesson.title, description: lesson.description || '' };
                                                  setModules(prev => prev.map(m =>
                                                    m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                  ));
                                                  handleUpdateLesson(lesson.id, mod.id, { content });
                                                }}
                                                bucket="assets"
                                                folder="pdfs"
                                                placeholder="Upload PDF Document"
                                                type="document"
                                                accept=".pdf"
                                                className="h-32"
                                              />
                                            </div>
                                            <div className="space-y-1">
                                              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Description (Optional)</label>
                                              <textarea
                                                className="w-full h-24 px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                                                placeholder="Brief description of the PDF..."
                                                value={typeof lesson.content === 'object' ? lesson.content?.description : ''}
                                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                                                  const currentUrl = typeof lesson.content === 'object' ? lesson.content?.url : lesson.content || '';
                                                  const content = { url: currentUrl, title: lesson.title, description: e.currentTarget.value };
                                                  setModules(prev => prev.map(m =>
                                                    m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                  ));
                                                }}
                                                onBlur={(e: React.FocusEvent<HTMLTextAreaElement>) => {
                                                  const currentUrl = typeof lesson.content === 'object' ? lesson.content?.url : lesson.content || '';
                                                  const content = { url: currentUrl, title: lesson.title, description: e.currentTarget.value };
                                                  handleUpdateLesson(lesson.id, mod.id, { content });
                                                }}
                                              />
                                            </div>
                                            <div className="flex items-center gap-2">
                                              <input
                                                type="checkbox"
                                                id={`downloadable-${lesson.id}`}
                                                checked={typeof lesson.content === 'object' ? lesson.content?.allowDownload !== false : true}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                  const currentContent = typeof lesson.content === 'object' ? lesson.content : { url: lesson.content };
                                                  const content = { ...currentContent, allowDownload: e.currentTarget.checked };
                                                  setModules(prev => prev.map(m =>
                                                    m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                  ));
                                                  handleUpdateLesson(lesson.id, mod.id, { content });
                                                }}
                                                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                              />
                                              <label htmlFor={`downloadable-${lesson.id}`} className="text-xs text-gray-700 dark:text-gray-300">
                                                Allow students to download this PDF
                                              </label>
                                            </div>
                                          </div>
                                        )}
                                        {(lesson.type === 'assignment') && (
                                          <div className="space-y-4">
                                            <div className="space-y-1">
                                              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Assignment Title</label>
                                              <input
                                                className="w-full px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500"
                                                placeholder="e.g., Final Essay Submission"
                                                value={typeof lesson.content === 'object' ? lesson.content?.assignmentTitle || '' : ''}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                  const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                  const content = { ...currentContent, assignmentTitle: e.currentTarget.value };
                                                  setModules(prev => prev.map(m =>
                                                    m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                  ));
                                                }}
                                                onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                                                  const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                  const content = { ...currentContent, assignmentTitle: e.currentTarget.value };
                                                  handleUpdateLesson(lesson.id, mod.id, { content });
                                                }}
                                              />
                                            </div>
                                            <div className="space-y-1">
                                              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Instructions / Prompt</label>
                                              <textarea
                                                className="w-full h-32 px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                                                placeholder="What should the student do for this assignment?"
                                                value={typeof lesson.content === 'object' ? lesson.content?.prompt || '' : lesson.content || ''}
                                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                                                  const currentContent = typeof lesson.content === 'object' ? lesson.content : { assignmentTitle: '' };
                                                  const content = { ...currentContent, prompt: e.currentTarget.value };
                                                  setModules(prev => prev.map(m =>
                                                    m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                  ));
                                                }}
                                                onBlur={(e: React.FocusEvent<HTMLTextAreaElement>) => {
                                                  const currentContent = typeof lesson.content === 'object' ? lesson.content : { assignmentTitle: '' };
                                                  const content = { ...currentContent, prompt: e.currentTarget.value };
                                                  handleUpdateLesson(lesson.id, mod.id, { content });
                                                }}
                                              />
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                              <div className="flex items-center gap-2">
                                                <input
                                                  type="checkbox"
                                                  id={`require-file-${lesson.id}`}
                                                  checked={typeof lesson.content === 'object' ? lesson.content?.requireFileUpload : false}
                                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                    const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                    const content = { ...currentContent, requireFileUpload: e.currentTarget.checked };
                                                    setModules(prev => prev.map(m =>
                                                      m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                    ));
                                                    handleUpdateLesson(lesson.id, mod.id, { content });
                                                  }}
                                                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                                />
                                                <label htmlFor={`require-file-${lesson.id}`} className="text-sm text-gray-700 dark:text-gray-300">
                                                  Require File Upload
                                                </label>
                                              </div>
                                              <div className="flex items-center gap-2">
                                                <input
                                                  type="checkbox"
                                                  id={`allow-text-${lesson.id}`}
                                                  checked={typeof lesson.content === 'object' ? lesson.content?.allowTextSubmission !== false : true}
                                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                    const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                    const content = { ...currentContent, allowTextSubmission: e.currentTarget.checked };
                                                    setModules(prev => prev.map(m =>
                                                      m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                    ));
                                                    handleUpdateLesson(lesson.id, mod.id, { content });
                                                  }}
                                                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                                />
                                                <label htmlFor={`allow-text-${lesson.id}`} className="text-sm text-gray-700 dark:text-gray-300">
                                                  Allow Text Submission
                                                </label>
                                              </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                              <div className="space-y-1">
                                                <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Max Score (Points)</label>
                                                <input
                                                  type="number"
                                                  className="w-full px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500"
                                                  placeholder="100"
                                                  value={typeof lesson.content === 'object' ? lesson.content?.maxScore || '' : ''}
                                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                    const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                    const content = { ...currentContent, maxScore: parseInt(e.currentTarget.value) || 0 };
                                                    setModules(prev => prev.map(m =>
                                                      m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                    ));
                                                  }}
                                                  onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                                                    const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                    const content = { ...currentContent, maxScore: parseInt(e.currentTarget.value) || 0 };
                                                    handleUpdateLesson(lesson.id, mod.id, { content });
                                                  }}
                                                />
                                              </div>
                                              <div className="space-y-1">
                                                <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Grading Method</label>
                                                <select
                                                  className="w-full px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none"
                                                  value={typeof lesson.content === 'object' ? lesson.content?.gradingMethod || 'points' : 'points'}
                                                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                                    const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                    const content = { ...currentContent, gradingMethod: e.currentTarget.value };
                                                    setModules(prev => prev.map(m =>
                                                      m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                    ));
                                                    handleUpdateLesson(lesson.id, mod.id, { content });
                                                  }}
                                                >
                                                  <option value="points">Points Based</option>
                                                  <option value="pass_fail">Pass / Fail</option>
                                                  <option value="manual_review">Manual Review Only</option>
                                                </select>
                                              </div>
                                            </div>
                                            <div className="space-y-1">
                                              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Instructor Notes (Private)</label>
                                              <textarea
                                                className="w-full h-20 px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                                                placeholder="Notes for grading..."
                                                value={typeof lesson.content === 'object' ? lesson.content?.instructorNotes || '' : ''}
                                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                                                  const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                  const content = { ...currentContent, instructorNotes: e.currentTarget.value };
                                                  setModules(prev => prev.map(m =>
                                                    m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, content } : l) } : m
                                                  ));
                                                }}
                                                onBlur={(e: React.FocusEvent<HTMLTextAreaElement>) => {
                                                  const currentContent = typeof lesson.content === 'object' ? lesson.content : { prompt: lesson.content };
                                                  const content = { ...currentContent, instructorNotes: e.currentTarget.value };
                                                  handleUpdateLesson(lesson.id, mod.id, { content });
                                                }}
                                              />
                                            </div>
                                          </div>
                                        )}
                                        {(lesson.type === 'quiz') && (
                                          <div className="space-y-4">
                                            {/* Quiz Builder CTA */}
                                            <div className="mt-4 p-6 border border-dashed border-primary-200 dark:border-primary-900/50 rounded-xl bg-primary-50/50 dark:bg-primary-900/10 text-center">
                                              <HelpCircle className="w-8 h-8 text-primary-400 mx-auto mb-3" />
                                              <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">Quiz Configuration</h4>
                                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 max-w-sm mx-auto">
                                                Build your quiz questions and configure settings like passing score and time limit in the Quiz Builder.
                                              </p>
                                              <Button
                                                onClick={(e) => {
                                                  e.preventDefault();
                                                  setQuizBuilderLesson({ id: lesson.id, title: lesson.title });
                                                }}
                                              >
                                                Open Quiz Builder
                                              </Button>
                                            </div>
                                          </div>
                                        )}
                                        <div className="grid grid-cols-2 gap-3">
                                          <div className="space-y-1">
                                            <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Duration (min)</label>
                                            <input
                                              type="number"
                                              className="w-full px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-primary-500"
                                              value={lesson.duration_minutes || ''}
                                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => { const val = parseInt(e.currentTarget.value) || 0; setModules(prev => prev.map(m =>
                                                m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, duration_minutes: val } : l) } : m
                                              )); }}
                                              onBlur={(e: React.FocusEvent<HTMLInputElement>) => handleUpdateLesson(lesson.id, mod.id, { duration_minutes: parseInt(e.currentTarget.value) || 0 })}
                                            />
                                          </div>
                                          <div className="space-y-1">
                                            <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Type</label>
                                            <select
                                              className="w-full px-3 py-2 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-900 dark:text-gray-100 outline-none"
                                              value={lesson.type}
                                              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                                const newType = e.currentTarget.value;
                                                handleUpdateLesson(lesson.id, mod.id, { type: newType });
                                                setModules(prev => prev.map(m =>
                                                  m.id === mod.id ? { ...m, lessons: m.lessons.map((l: any) => l.id === lesson.id ? { ...l, type: newType } : l) } : m
                                                ));
                                              }}
                                            >
                                              {LESSON_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                                            </select>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                  </SortableLessonItem>
                                );
                              })}
                          </div>
                          </SortableContext>
                          </DndContext>
                        ) : (
                          <div className="py-6 text-center text-gray-400 text-sm mb-4">
                            No lessons in this module yet
                          </div>
                        )}

                        {/* Add Lesson Buttons */}
                        <div className="flex flex-wrap gap-2">
                          {LESSON_TYPES.map(lt => {
                            const Icon = lt.icon;
                            return (
                              <button
                                key={lt.value}
                                onClick={() => handleAddLesson(mod.id, lt.value)}
                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-500 bg-white border border-gray-200 rounded-lg hover:border-primary-300 hover:text-primary-600 transition-colors"
                              >
                                <Icon className="w-3.5 h-3.5" />
                                {lt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quiz Builder Modal */}
      {quizBuilderLesson && (
        <QuizBuilder
          lessonId={quizBuilderLesson.id}
          lessonTitle={quizBuilderLesson.title}
          onClose={() => setQuizBuilderLesson(null)}
          onSaved={() => { if (courseId) loadCourse(courseId); }}
        />
      )}

      {/* Block-based Lesson Editor Modal */}
      {blockEditorLesson && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">
              <Layers className="w-4 h-4 inline mr-2" />
              Standard Editor: {blockEditorLesson.title}
            </h3>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setBlockEditorLesson(null)}
              >
                <X className="w-4 h-4 mr-1" />
                Close
              </Button>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <BlockLessonEditor
              initialContent={(() => {
                // Parse existing content into LessonContent format
                const content = blockEditorLesson.content;
                if (!content) return { version: '1.0', blocks: [] };
                if (typeof content === 'object' && content.blocks) {
                  return content as LessonContent;
                }
                // Convert simple body/prompt string to a text block
                const textContent = typeof content === 'object'
                  ? (content.body || content.prompt || '')
                  : String(content || '');
                return {
                  version: '1.0',
                  blocks: textContent ? [{
                    id: `block_${Date.now()}`,
                    type: 'text',
                    props: { content: textContent, alignment: 'left', fontSize: 'base', color: '' }
                  }] : []
                };
              })()}
              onSave={async (content: LessonContent) => {
                // Save the block-based content
                try {
                  await handleUpdateLesson(blockEditorLesson.id, blockEditorLesson.moduleId, { content });
                  setBlockEditorLesson(null);
                  toast.success('Lesson content saved!');
                } catch (err) {
                  toast.error('Failed to save lesson content');
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Interactive Lesson Studio Modal */}
      {interactiveEditorLesson && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-purple-900 to-pink-900 border-b border-purple-700">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Interactive Studio: {interactiveEditorLesson.title}
            </h3>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-purple-400 text-white hover:bg-purple-800"
                onClick={() => setInteractiveEditorLesson(null)}
              >
                <X className="w-4 h-4 mr-1" />
                Close
              </Button>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <InteractiveLessonEditor
              initialContent={(() => {
                const content = interactiveEditorLesson.content;
                // If already an interactive lesson format, use it directly
                if (content && typeof content === 'object' && content.scenes) {
                  return content as InteractiveLesson;
                }
                // Return undefined to let the editor create a default interactive lesson
                return undefined;
              })()}
              onSave={async (content: InteractiveLesson) => {
                try {
                  await handleUpdateLesson(interactiveEditorLesson.id, interactiveEditorLesson.moduleId, {
                    content: { ...content, type: 'interactive' }
                  });
                  setInteractiveEditorLesson(null);
                  toast.success('Interactive lesson saved!');
                } catch (err) {
                  toast.error('Failed to save interactive lesson');
                }
              }}
              onPreview={(content: InteractiveLesson) => {
                const newWindow = window.open('', '_blank', 'width=1200,height=800');
                if (newWindow) {
                  // Import the LessonBlockRenderer styles
                  newWindow.document.write(`
                    <!DOCTYPE html>
                    <html>
                      <head>
                        <title>Lesson Preview</title>
                        <meta charset="utf-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1">
                        <script src="https://cdn.tailwindcss.com"></script>
                        <style>
                          body { 
                            margin: 0; 
                            padding: 20px; 
                            font-family: system-ui, -apple-system, sans-serif;
                            background: #f8fafc;
                          }
                          .preview-container { 
                            max-width: 1200px; 
                            margin: 0 auto;
                            background: white;
                            border-radius: 12px;
                            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                            overflow: hidden;
                          }
                          .preview-header {
                            padding: 24px;
                            border-bottom: 1px solid #e5e7eb;
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: white;
                          }
                          .scene { 
                            margin: 0;
                            padding: 32px;
                            border-bottom: 1px solid #e5e7eb;
                          }
                          .scene:last-child {
                            border-bottom: none;
                          }
                          .scene-title { 
                            font-size: 28px; 
                            font-weight: bold; 
                            margin-bottom: 8px;
                            color: #1f2937;
                          }
                          .scene-description {
                            color: #6b7280;
                            margin-bottom: 24px;
                          }
                          .section { 
                            margin-bottom: 32px;
                          }
                          .section-title {
                            font-size: 18px;
                            font-weight: 600;
                            margin-bottom: 16px;
                            color: #374151;
                          }
                          .block { 
                            margin-bottom: 16px;
                          }
                        </style>
                      </head>
                      <body>
                        <div class="preview-container">
                          <div class="preview-header">
                            <h1 style="margin: 0; font-size: 32px;">${content.title || 'Untitled Lesson'}</h1>
                            <p style="margin: 8px 0 0 0; opacity: 0.9;">${content.scenes?.length || 0} Scenes</p>
                          </div>
                          <div id="preview-content"></div>
                        </div>
                        <script>
                          // Simple block renderer for preview
                          const renderBlock = (block) => {
                            const blockDiv = document.createElement('div');
                            blockDiv.className = 'block';
                            blockDiv.style.cssText = 'padding: 16px; background: #f9fafb; border-radius: 8px; border: 1px solid #e5e7eb;';
                            
                            let content = '';
                            switch(block.type) {
                              case 'text':
                                content = '<div style="color: #1f2937;">' + (block.props.content || '') + '</div>';
                                break;
                              case 'heading':
                                const level = block.props.level || 2;
                                const size = 6 - level; // h1=48px, h2=36px, h3=30px, etc.
                                content = '<h' + level + ' style="color: #1f2937; font-size: ' + (size * 6) + 'px; margin: 0;">' + (block.props.content || '') + '</h' + level + '>';
                                break;
                              case 'image':
                                content = '<img src="' + (block.props.src || '') + '" alt="' + (block.props.alt || '') + '" style="max-width: 100%; height: auto; border-radius: 4px;">';
                                if (block.props.caption) {
                                  content += '<p style="margin-top: 8px; color: #6b7280; font-size: 14px;">' + block.props.caption + '</p>';
                                }
                                break;
                              case 'button':
                                if (block.props.href) {
                                  content = '<a href="' + block.props.href + '" style="display: inline-block; padding: 12px 24px; background: #3b82f6; color: white; text-decoration: none; border-radius: 6px; font-weight: 600;">' + (block.props.text || 'Click Here') + '</a>';
                                } else {
                                  content = '<button style="padding: 12px 24px; background: #3b82f6; color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">' + (block.props.text || 'Click Here') + '</button>';
                                }
                                break;
                              case 'cta':
                                content = '<div style="padding: 32px; background: ' + (block.props.backgroundColor || '#f8fafc') + '; border-radius: 12px; text-align: ' + (block.props.alignment || 'center') + ';">';
                                content += '<h2 style="color: ' + (block.props.textColor || '#1e293b') + '; margin-bottom: 16px;">' + (block.props.title || '') + '</h2>';
                                content += '<p style="color: ' + (block.props.textColor || '#1e293b') + '; opacity: 0.9; margin-bottom: 24px;">' + (block.props.description || '') + '</p>';
                                if (block.props.buttonHref) {
                                  content += '<a href="' + block.props.buttonHref + '" style="display: inline-block; padding: 16px 32px; background: #3b82f6; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 18px;">' + (block.props.buttonText || 'Learn More') + '</a>';
                                } else {
                                  content += '<button style="padding: 16px 32px; background: #3b82f6; color: white; border: none; border-radius: 8px; font-weight: 600; font-size: 18px; cursor: pointer;">' + (block.props.buttonText || 'Learn More') + '</button>';
                                }
                                content += '</div>';
                                break;
                              default:
                                content = '<div style="color: #6b7280;"><strong>' + block.type + ':</strong> ' + JSON.stringify(block.props || {}, null, 2) + '</div>';
                            }
                            
                            blockDiv.innerHTML = content;
                            return blockDiv;
                          };
                          
                          const content = ${JSON.stringify(content)};
                          const previewDiv = document.getElementById('preview-content');
                          
                          if (content.scenes) {
                            content.scenes.forEach((scene, sceneIndex) => {
                              const sceneDiv = document.createElement('div');
                              sceneDiv.className = 'scene';
                              
                              let sceneHTML = '<h2 class="scene-title">Scene ' + (sceneIndex + 1) + ': ' + (scene.title || 'Untitled') + '</h2>';
                              if (scene.description) {
                                sceneHTML += '<p class="scene-description">' + scene.description + '</p>';
                              }
                              
                              sceneDiv.innerHTML = sceneHTML;
                              
                              if (scene.sections) {
                                scene.sections.forEach(section => {
                                  const sectionDiv = document.createElement('div');
                                  sectionDiv.className = 'section';
                                  
                                  if (section.title) {
                                    sectionDiv.innerHTML += '<h3 class="section-title">' + section.title + '</h3>';
                                  }
                                  
                                  if (section.blocks) {
                                    section.blocks.forEach(block => {
                                      sectionDiv.appendChild(renderBlock(block));
                                    });
                                  }
                                  
                                  sceneDiv.appendChild(sectionDiv);
                                });
                              }
                              
                              previewDiv.appendChild(sceneDiv);
                            });
                          }
                        </script>
                      </body>
                    </html>
                  `);
                  newWindow.document.close();
                }
              }}
            />
          </div>
        </div>
      )}
      {ConfirmDialog}
    </div>
  );
};

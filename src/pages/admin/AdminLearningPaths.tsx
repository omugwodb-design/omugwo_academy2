import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Search, Edit, Trash2, BookOpen, Layers, 
  ChevronRight, X, Check, GripVertical, Info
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
import { Badge } from '../../components/ui/Badge';
import { 
  getLearningPaths, createLearningPath, updateLearningPath, 
  deleteLearningPath, getCourses, addCourseToLearningPath, 
  removeCourseFromLearningPath, reorderLearningPathCourses 
} from '../../core/lms/lms-service';
import { toast } from 'react-hot-toast';
import { useConfirm } from '../../hooks/useConfirm';

const SortableItem: React.FC<{ course: any; onRemove: () => void }> = ({ course, onRemove }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: course.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 0,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-2xl border border-primary-200 dark:border-primary-900/50 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-400">
          <GripVertical className="w-5 h-5" />
        </div>
        <img src={course.thumbnail_url} className="w-10 h-10 rounded-lg object-cover" />
        <div>
          <p className="text-sm font-bold text-gray-900 dark:text-white">{course.title}</p>
          <p className="text-xs text-gray-500">₦{course.price}</p>
        </div>
      </div>
      <button 
        onClick={onRemove}
        className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
};

export const AdminLearningPaths: React.FC = () => {
  const [learningPaths, setLearningPaths] = useState<any[]>([]);
  const [availableCourses, setAvailableCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPath, setEditingPath] = useState<any>(null);
  const [selectedPathForCourses, setSelectedPathForCourses] = useState<any>(null);
  const [coursesInPath, setCoursesInPath] = useState<any[]>([]);
  
  const { confirm, ConfirmDialog } = useConfirm();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    console.log('AdminLearningPaths: Fetching data...');
    try {
      setIsLoading(true);
      const [paths, courses] = await Promise.all([
        getLearningPaths(),
        getCourses({ published: true })
      ]);
      console.log('AdminLearningPaths: Data fetched successfully', { pathsCount: paths.length, coursesCount: courses.length });
      setLearningPaths(paths);
      setAvailableCourses(courses);
      
      // Sync selected path if one was active
      if (selectedPathForCourses) {
        const updated = paths.find(p => p.id === selectedPathForCourses.id);
        if (updated) {
          setSelectedPathForCourses(updated);
          setCoursesInPath(updated.courses || []);
        }
      }
    } catch (err) {
      console.error('AdminLearningPaths: Error fetching data:', err);
      toast.error('Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = coursesInPath.findIndex(c => c.id === active.id);
    const newIndex = coursesInPath.findIndex(c => c.id === over.id);

    const reordered = arrayMove(coursesInPath, oldIndex, newIndex);
    setCoursesInPath(reordered);

    try {
      await reorderLearningPathCourses(selectedPathForCourses.id, reordered.map((c, i) => ({
        courseId: c.id,
        order_index: i
      })));
      toast.success('Sequence updated');
    } catch (err) {
      toast.error('Failed to save order');
      fetchData();
    }
  };

  const handleSavePath = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      icon: formData.get('icon') as string,
      is_active: true,
      is_bundle: formData.get('is_bundle') === 'true',
      price: parseFloat(formData.get('price') as string || '0'),
      original_price: parseFloat(formData.get('original_price') as string || '0'),
    };

    try {
      if (editingPath) {
        await updateLearningPath(editingPath.id, data);
        toast.success('Learning path updated');
      } else {
        await createLearningPath(data);
        toast.success('Learning path created');
      }
      setIsModalOpen(false);
      setEditingPath(null);
      fetchData();
    } catch (err) {
      toast.error('Failed to save learning path');
    }
  };

  const handleDeletePath = async (id: string) => {
    const confirmed = await confirm({
      title: 'Delete Learning Path',
      description: 'Are you sure you want to delete this learning path? This will not delete the courses within it.',
      confirmText: 'Delete',
      danger: true
    });

    if (confirmed) {
      try {
        await deleteLearningPath(id);
        toast.success('Learning path deleted');
        fetchData();
      } catch (err) {
        toast.error('Failed to delete');
      }
    }
  };

  const toggleCourseInPath = async (lpId: string, courseId: string, isInPath: boolean) => {
    try {
      if (isInPath) {
        await removeCourseFromLearningPath(lpId, courseId);
        toast.success('Course removed from path');
      } else {
        await addCourseToLearningPath(lpId, courseId);
        toast.success('Course added to path');
      }
      fetchData();
    } catch (err) {
      toast.error('Failed to update courses');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Learning Paths</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Guide your students with curated course sequences</p>
        </div>
        <Button 
          onClick={() => { setEditingPath(null); setIsModalOpen(true); }}
          leftIcon={<Plus className="w-5 h-5" />}
        >
          New Path
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Paths List */}
        <div className="space-y-4">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input 
              placeholder="Filter paths..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {isLoading ? (
            <div className="py-20 flex justify-center"><div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" /></div>
          ) : learningPaths.filter(p => (p.title || '').toLowerCase().includes(searchQuery.toLowerCase())).map(lp => (
            <Card 
              key={lp.id} 
              className={`p-5 cursor-pointer transition-all border-2 ${selectedPathForCourses?.id === lp.id ? 'border-primary-500 shadow-lg ring-1 ring-primary-500/20' : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-800'}`}
              onClick={() => {
                setSelectedPathForCourses(lp);
                setCoursesInPath(lp.courses || []);
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center text-primary-600">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{lp.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-1 mt-1">{lp.description || 'No description'}</p>
                    <div className="flex items-center gap-3 mt-2">
                       <Badge variant="outline" className="text-[10px] uppercase font-black tracking-widest">{lp.courseCount} Courses</Badge>
                       {lp.is_bundle && <Badge variant="warning" className="text-[10px] uppercase">Bundle: ₦{lp.price}</Badge>}
                       {lp.isActive ? <Badge variant="success" className="text-[10px] uppercase">Active</Badge> : <Badge variant="secondary" className="text-[10px] uppercase">Inactive</Badge>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setEditingPath(lp); setIsModalOpen(true); }}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-colors text-gray-600"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDeletePath(lp.id); }}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Course Assignment Area */}
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-3xl p-8 border-2 border-dashed border-gray-200 dark:border-gray-800">
          {selectedPathForCourses ? (
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black text-gray-900 dark:text-white">Courses in "{selectedPathForCourses.title}"</h3>
                <span className="text-sm font-bold text-gray-400">{selectedPathForCourses.courseCount} total</span>
              </div>
              
              <div className="space-y-3 overflow-y-auto pr-2 max-h-[600px] fancy-scrollbar">
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={coursesInPath.map(c => c.id)} strategy={verticalListSortingStrategy}>
                    {coursesInPath.map((course, idx) => (
                      <SortableItem key={course.id} course={course} onRemove={() => toggleCourseInPath(selectedPathForCourses.id, course.id, true)} />
                    ))}
                  </SortableContext>
                </DndContext>

                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                  <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Add More Courses</h4>
                  <div className="space-y-2">
                    {availableCourses.filter(ac => !coursesInPath.some(cip => cip.id === ac.id)).map(course => (
                      <div key={course.id} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-3">
                          <img src={course.thumbnail_url} className="w-8 h-8 rounded object-cover" />
                          <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{course.title}</span>
                        </div>
                        <button 
                          onClick={() => toggleCourseInPath(selectedPathForCourses.id, course.id, false)}
                          className="p-1.5 hover:bg-primary-50 text-gray-400 hover:text-primary-600 rounded-lg transition-colors"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-16 h-16 bg-gray-200 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-gray-400 mb-4 scale-110">
                <Info className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2 tracking-tight">Select a Learning Path</h4>
              <p className="text-sm text-gray-500 max-w-xs">Select a path on the left to manage the courses included in that curriculum.</p>
            </div>
          )}
        </div>
      </div>

      {/* Path Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="px-8 pt-10 pb-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                    {editingPath ? 'Edit Learning Path' : 'Create Learning Path'}
                  </h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"><X className="w-5 h-5" /></button>
                </div>
                
                <form onSubmit={handleSavePath} className="space-y-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Path Title</label>
                    <Input name="title" defaultValue={editingPath?.title} placeholder="e.g. Master Postnatal Care" required />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Description</label>
                    <textarea 
                      name="description" 
                      defaultValue={editingPath?.description}
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-gray-900 rounded-2xl p-4 text-sm font-medium transition-all outline-none resize-none"
                      rows={3}
                      placeholder="Help students understand why they should follow this path..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Icon (Lucide name)</label>
                    <Input name="icon" defaultValue={editingPath?.icon} placeholder="layers, heart, book..." />
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-800 pt-6">
                    <div className="col-span-2">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          name="is_bundle" 
                          value="true"
                          defaultChecked={editingPath?.is_bundle} 
                          className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" 
                        />
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300 group-hover:text-primary-600 transition-colors">Implement as sellable Bundle</span>
                      </label>
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Bundle Price (₦)</label>
                      <Input name="price" type="number" defaultValue={editingPath?.price} placeholder="0" />
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Original Value (₦)</label>
                      <Input name="original_price" type="number" defaultValue={editingPath?.original_price} placeholder="0" />
                    </div>
                  </div>
                  <div className="pt-4">
                    <Button type="submit" className="w-full h-14 text-lg font-black" size="lg">
                      {editingPath ? 'Save Changes' : 'Create Path'}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {ConfirmDialog}
    </div>
  );
};

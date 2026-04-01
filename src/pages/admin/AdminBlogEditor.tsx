import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Save, ArrowLeft, Eye, Settings, LayoutTemplate, 
  Plus, Trash2, GripVertical, Image, Type, Video, 
  Quote, Link, List, Code, Table, FileText, Sparkles,
  ChevronDown, ChevronRight, Palette, Layers, Archive
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { toast } from 'react-hot-toast';
import { supabase } from '../../lib/supabase';
import { MediaUpload } from '../../components/ui/MediaUpload';
import type { BlogBlock, BlogBlockType, BlogTemplate } from '../../core/blog/blog-editor-types';
import { BLOG_TEMPLATES, BLOCK_MENU } from '../../core/blog/blog-editor-types';

export function AdminBlogEditor() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  // Post metadata
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [categoryId, setCategoryId] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [authorId, setAuthorId] = useState('');

  // Content blocks
  const [blocks, setBlocks] = useState<BlogBlock[]>([]);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'content' | 'settings' | 'seo'>('content');
  const [showTemplates, setShowTemplates] = useState(!isEditing);
  const [categories, setCategories] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(isEditing);

  // Load data
  useEffect(() => {
    fetchCategories();
    if (isEditing && id) {
      fetchPost(id);
    }
  }, [id, isEditing]);

  const fetchCategories = async () => {
    const { data } = await supabase.from('blog_categories').select('*').order('name');
    setCategories(data || []);
  };

  const fetchPost = async (postId: string) => {
    setIsLoading(true);
    try {
      const { data: post, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('id', postId)
        .single();

      if (error) throw error;
      if (post) {
        setTitle(post.title || '');
        setSlug(post.slug || '');
        setExcerpt(post.excerpt || '');
        setFeaturedImage(post.featured_image || '');
        setStatus(post.status || 'draft');
        setCategoryId(post.category_id || '');
        setTags(post.tags || []);
        setSeoTitle(post.seo_title || '');
        setSeoDescription(post.seo_description || '');
        setAuthorId(post.author_id || '');
        setBlocks(post.content?.blocks || []);
      }
    } catch (err) {
      toast.error('Failed to load post');
    } finally {
      setIsLoading(false);
    }
  };

  // Generate UUID compatible with all browsers
  const generateId = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  // Template selection
  const applyTemplate = (template: BlogTemplate) => {
    console.log('Template clicked:', template);
    try {
      const newBlocks = template.blocks.map(b => ({ ...b, id: generateId() }));
      console.log('New blocks:', newBlocks);
      setBlocks(newBlocks);
      setShowTemplates(false);
      toast.success(`Applied template: ${template.name}`);
    } catch (error) {
      console.error('Error applying template:', error);
      toast.error('Failed to apply template');
    }
  };

  // Block management
  const addBlock = (type: BlogBlockType, index?: number) => {
    const newBlock: BlogBlock = {
      id: generateId(),
      type,
      content: getDefaultContent(type),
      styles: { alignment: 'left', width: 'contained' }
    };

    if (index !== undefined) {
      const newBlocks = [...blocks];
      newBlocks.splice(index + 1, 0, newBlock);
      setBlocks(newBlocks);
    } else {
      setBlocks([...blocks, newBlock]);
    }
    setSelectedBlockId(newBlock.id);
  };

  const getDefaultContent = (type: BlogBlockType) => {
    switch (type) {
      case 'heading': return { level: 2, text: 'New Heading' };
      case 'paragraph': return { text: 'Start typing your content here...' };
      case 'image': return { url: '', alt: '', caption: '' };
      case 'video': return { url: '', provider: 'youtube', caption: '' };
      case 'quote': return { text: 'Enter your quote here...', author: '', alignment: 'center' };
      case 'callout': return { type: 'info', title: '', text: 'Callout content...' };
      case 'list': return { type: 'bulleted', items: ['Item 1', 'Item 2', 'Item 3'] };
      case 'divider': return {};
      case 'code': return { language: 'javascript', code: '// Your code here' };
      case 'table': return { headers: ['Column 1', 'Column 2'], rows: [['Data 1', 'Data 2']] };
      case 'button': return { text: 'Click Here', url: '', style: 'primary', alignment: 'center' };
      case 'gallery': return { images: [] };
      case 'embed': return { url: '', type: 'generic' };
      case 'author_box': return { showAvatar: true, showBio: true };
      case 'related_posts': return { count: 3, filter: 'category' };
      case 'newsletter_signup': return { title: 'Subscribe to our newsletter', buttonText: 'Subscribe' };
      case 'interactive_quiz': return { question: '', options: [''], correctAnswer: 0, explanation: '' };
      case 'poll': return { question: '', options: ['Option 1', 'Option 2'] };
      case 'countdown': return { targetDate: '', label: '' };
      default: return {};
    }
  };

  const updateBlock = (blockId: string, updates: Partial<BlogBlock>) => {
    setBlocks(blocks.map(b => b.id === blockId ? { ...b, ...updates } : b));
  };

  const updateBlockContent = (blockId: string, contentUpdates: any) => {
    setBlocks(blocks.map(b => 
      b.id === blockId ? { ...b, content: { ...b.content, ...contentUpdates } } : b
    ));
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === blocks.length - 1) return;
    
    const newBlocks = [...blocks];
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    [newBlocks[index], newBlocks[swapIndex]] = [newBlocks[swapIndex], newBlocks[index]];
    setBlocks(newBlocks);
  };

  const deleteBlock = (blockId: string) => {
    setBlocks(blocks.filter(b => b.id !== blockId));
    if (selectedBlockId === blockId) setSelectedBlockId(null);
  };

  // Save post
  const handleSave = async (publish = false) => {
    if (!title) {
      toast.error('Please enter a title');
      return;
    }

    setIsSaving(true);
    try {
      const postData = {
        title,
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        excerpt,
        featured_image: featuredImage,
        status: publish ? 'published' : status,
        category_id: categoryId,
        tags,
        seo_title: seoTitle || title,
        seo_description,
        content: { blocks },
        updated_at: new Date().toISOString()
      };

      if (isEditing && id) {
        const { error } = await supabase
          .from('blog_posts')
          .update(postData)
          .eq('id', id);
        if (error) throw error;
        toast.success(publish ? 'Post published!' : 'Post updated!');
      } else {
        const { data: user } = await supabase.auth.getUser();
        const { data, error } = await supabase
          .from('blog_posts')
          .insert({ ...postData, author_id: user.user?.id })
          .select()
          .single();
        if (error) throw error;
        toast.success(publish ? 'Post published!' : 'Post created!');
        navigate(`/admin/blogs/${data.id}/edit`, { replace: true });
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to save post');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
      </div>
    );
  }

  // Template Selection Modal
  if (showTemplates) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Choose a Template</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Start with a pre-designed layout or from scratch</p>
            </div>
            <Button variant="outline" onClick={() => setShowTemplates(false)}>
              Start from Scratch
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_TEMPLATES.map((template) => (
              <div 
                key={template.id} 
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800"
                onClick={() => {
                  console.log('Template div clicked:', template);
                  applyTemplate(template);
                }}
              >
                <div className="aspect-video bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <LayoutTemplate className="w-12 h-12 text-gray-400" />
                </div>
                <div className="p-4">
                  <span className="text-xs font-medium text-primary-600 uppercase tracking-wide">
                    {template.category}
                  </span>
                  <h3 className="font-bold text-gray-900 dark:text-white mt-1">{template.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{template.description}</p>
                  <div className="mt-4 text-xs text-gray-500">
                    {template.blocks.length} blocks
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/admin/blogs')} 
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </button>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post Title"
              className="w-80 border-0 text-lg font-semibold focus-visible:ring-0"
            />
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => setShowTemplates(true)}>
              <LayoutTemplate className="w-4 h-4 mr-2" />
              Templates
            </Button>
            <Button variant="outline" onClick={() => handleSave(false)} isLoading={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button onClick={() => handleSave(true)} isLoading={isSaving}>
              <Eye className="w-4 h-4 mr-2" />
              Publish
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pb-2">
          {[
            { id: 'content', label: 'Content', icon: Type },
            { id: 'settings', label: 'Settings', icon: Settings },
            { id: 'seo', label: 'SEO', icon: GripVertical },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeTab === tab.id 
                  ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400' 
                  : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex">
        {/* Main Content Area */}
        <div className="flex-1 p-6">
          {activeTab === 'content' && (
            <div className="max-w-3xl mx-auto space-y-4">
              {/* Blocks */}
              {blocks.map((block, index) => (
                <BlockEditor
                  key={block.id}
                  block={block}
                  isSelected={selectedBlockId === block.id}
                  onSelect={() => setSelectedBlockId(block.id)}
                  onUpdate={(updates) => updateBlock(block.id, updates)}
                  onUpdateContent={(content) => updateBlockContent(block.id, content)}
                  onMoveUp={() => moveBlock(index, 'up')}
                  onMoveDown={() => moveBlock(index, 'down')}
                  onDelete={() => deleteBlock(block.id)}
                  onAddBelow={(type) => addBlock(type, index)}
                />
              ))}

              {/* Add Block Button */}
              <div className="flex justify-center py-8">
                <div className="relative group">
                  <Button variant="outline" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Block
                  </Button>
                  
                  {/* Block Menu */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <div className="p-2 max-h-80 overflow-y-auto">
                      {BLOCK_MENU.map((category) => (
                        <div key={category.category} className="mb-3">
                          <div className="text-xs font-semibold text-gray-500 uppercase px-2 py-1">
                            {category.category}
                          </div>
                          <div className="grid grid-cols-2 gap-1">
                            {category.items.map((item) => (
                              <button
                                key={item.type}
                                onClick={() => addBlock(item.type as BlogBlockType)}
                                className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                              >
                                <item.icon className="w-4 h-4" />
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Post Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Slug</label>
                    <Input
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="post-url-slug"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900"
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Excerpt</label>
                    <textarea
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900"
                      placeholder="Brief description of the post..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Featured Image</label>
                    <MediaUpload
                      value={featuredImage}
                      onChange={setFeaturedImage}
                      bucket="assets"
                      folder="blog"
                      className="h-40"
                    />
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">SEO Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">SEO Title</label>
                    <Input
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      placeholder={title}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Meta Description</label>
                    <textarea
                      value={seoDescription}
                      onChange={(e) => setSeoDescription(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900"
                      placeholder="Description for search engines..."
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {seoDescription.length}/160 characters
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Right Sidebar - Block Properties */}
        {selectedBlockId && activeTab === 'content' && (
          <div className="w-80 bg-white dark:bg-gray-950 border-l border-gray-200 dark:border-gray-800 p-4">
            <BlockProperties
              block={blocks.find(b => b.id === selectedBlockId)!}
              onUpdate={(updates) => updateBlock(selectedBlockId, updates)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Block Editor Component
function BlockEditor({ 
  block, 
  isSelected, 
  onSelect, 
  onUpdate, 
  onUpdateContent,
  onMoveUp, 
  onMoveDown, 
  onDelete,
  onAddBelow 
}: { 
  block: BlogBlock;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<BlogBlock>) => void;
  onUpdateContent: (content: any) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
  onAddBelow: (type: BlogBlockType) => void;
}) {
  const [showAddMenu, setShowAddMenu] = useState(false);

  const renderBlockContent = () => {
    switch (block.type) {
      case 'heading':
        const HeadingTag = `h${block.content.level || 2}` as keyof JSX.IntrinsicElements;
        return (
          <HeadingTag className={`font-bold text-gray-900 dark:text-white ${
            block.content.level === 1 ? 'text-3xl' : 
            block.content.level === 2 ? 'text-2xl' : 'text-xl'
          } text-${block.styles?.alignment || 'left'}`}>
            <input
              type="text"
              value={block.content.text || ''}
              onChange={(e) => onUpdateContent({ text: e.target.value })}
              className="w-full bg-transparent border-0 p-0 focus:ring-0"
              placeholder="Heading text..."
            />
          </HeadingTag>
        );
      
      case 'paragraph':
        return (
          <textarea
            value={block.content.text || ''}
            onChange={(e) => onUpdateContent({ text: e.target.value })}
            className="w-full bg-transparent border-0 p-0 focus:ring-0 resize-y min-h-[80px] text-gray-700 dark:text-gray-300"
            placeholder="Enter your paragraph text..."
            rows={3}
          />
        );
      
      case 'image':
        return (
          <div className="space-y-3">
            {block.content.url ? (
              <img 
                src={block.content.url} 
                alt={block.content.alt || ''}
                className="w-full rounded-lg"
              />
            ) : (
              <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                <MediaUpload
                  value={block.content.url}
                  onChange={(url) => onUpdateContent({ url })}
                  bucket="assets"
                  folder="blog"
                  className="h-full"
                />
              </div>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                value={block.content.alt || ''}
                onChange={(e) => onUpdateContent({ alt: e.target.value })}
                className="flex-1 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded px-2 py-1"
                placeholder="Alt text..."
              />
              <input
                type="text"
                value={block.content.caption || ''}
                onChange={(e) => onUpdateContent({ caption: e.target.value })}
                className="flex-1 text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded px-2 py-1"
                placeholder="Caption..."
              />
            </div>
          </div>
        );
      
      case 'quote':
        return (
          <div className="border-l-4 border-primary-500 pl-4 py-2">
            <textarea
              value={block.content.text || ''}
              onChange={(e) => onUpdateContent({ text: e.target.value })}
              className="w-full bg-transparent border-0 p-0 focus:ring-0 resize-y italic text-lg text-gray-700 dark:text-gray-300"
              placeholder="Enter quote..."
              rows={2}
            />
            <input
              type="text"
              value={block.content.author || ''}
              onChange={(e) => onUpdateContent({ author: e.target.value })}
              className="w-full mt-2 text-sm bg-transparent border-0 p-0 focus:ring-0 text-gray-500"
              placeholder="- Author"
            />
          </div>
        );
      
      case 'callout':
        return (
          <div className={`p-4 rounded-lg ${
            block.content.type === 'info' ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500' :
            block.content.type === 'tip' ? 'bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500' :
            block.content.type === 'warning' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500' :
            block.content.type === 'learning' ? 'bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500' :
            'bg-gray-50 dark:bg-gray-800 border-l-4 border-gray-500'
          }`}>
            {block.content.title && (
              <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">{block.content.title}</h4>
            )}
            <textarea
              value={block.content.text || ''}
              onChange={(e) => onUpdateContent({ text: e.target.value })}
              className="w-full bg-transparent border-0 p-0 focus:ring-0 resize-y"
              placeholder="Callout content..."
              rows={2}
            />
          </div>
        );
      
      case 'list':
        return (
          <div className="space-y-2">
            {(block.content.items || []).map((item: string, idx: number) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-gray-400">
                  {block.content.type === 'numbered' ? `${idx + 1}.` : '•'}
                </span>
                <input
                  type="text"
                  value={item}
                  onChange={(e) => {
                    const newItems = [...(block.content.items || [])];
                    newItems[idx] = e.target.value;
                    onUpdateContent({ items: newItems });
                  }}
                  className="flex-1 bg-transparent border-0 p-0 focus:ring-0"
                  placeholder={`Item ${idx + 1}`}
                />
                <button
                  onClick={() => {
                    const newItems = (block.content.items || []).filter((_: string, i: number) => i !== idx);
                    onUpdateContent({ items: newItems });
                  }}
                  className="text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onUpdateContent({ items: [...(block.content.items || []), ''] })}
            >
              <Plus className="w-4 h-4 mr-1" /> Add Item
            </Button>
          </div>
        );
      
      case 'divider':
        return <hr className="border-gray-200 dark:border-gray-800" />;
      
      case 'code':
        return (
          <div className="space-y-2">
            <select
              value={block.content.language || 'javascript'}
              onChange={(e) => onUpdateContent({ language: e.target.value })}
              className="text-xs bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-2 py-1"
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="css">CSS</option>
              <option value="html">HTML</option>
              <option value="sql">SQL</option>
              <option value="json">JSON</option>
            </select>
            <textarea
              value={block.content.code || ''}
              onChange={(e) => onUpdateContent({ code: e.target.value })}
              className="w-full font-mono text-sm bg-gray-900 text-gray-100 rounded-lg p-4 resize-y min-h-[120px]"
              placeholder="// Your code here"
              rows={5}
            />
          </div>
        );
      
      case 'button':
        return (
          <div className="space-y-2">
            <div className={`flex justify-${block.content.alignment || 'center'}`}>
              <input
                type="text"
                value={block.content.text || ''}
                onChange={(e) => onUpdateContent({ text: e.target.value })}
                className={`px-6 py-3 rounded-lg font-medium text-center cursor-text ${
                  block.content.style === 'primary' 
                    ? 'bg-primary-600 text-white' 
                    : block.content.style === 'secondary'
                    ? 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-white'
                    : 'border-2 border-primary-600 text-primary-600'
                }`}
                placeholder="Button text"
              />
            </div>
            <input
              type="text"
              value={block.content.url || ''}
              onChange={(e) => onUpdateContent({ url: e.target.value })}
              className="w-full text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded px-2 py-1"
              placeholder="Button URL..."
            />
          </div>
        );
      
      case 'video':
        return (
          <div className="space-y-2">
            <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
              {block.content.url ? (
                <div className="text-green-600 flex items-center gap-2">
                  <Video className="w-6 h-6" />
                  Video: {block.content.url}
                </div>
              ) : (
                <div className="text-center">
                  <Video className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Add video URL</p>
                </div>
              )}
            </div>
            <input
              type="text"
              value={block.content.url || ''}
              onChange={(e) => onUpdateContent({ url: e.target.value })}
              className="w-full text-sm bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded px-2 py-1"
              placeholder="YouTube or video URL..."
            />
          </div>
        );
      
      case 'interactive_quiz':
        return (
          <div className="bg-gray-50 dark:bg-gray-900 border-2 border-dashed border-primary-300 dark:border-primary-700 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-primary-600">
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold">Interactive Quiz Block</span>
            </div>
            <input
              type="text"
              value={block.content.question || ''}
              onChange={(e) => onUpdateContent({ question: e.target.value })}
              className="w-full mb-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2"
              placeholder="Quiz question..."
            />
            <div className="space-y-2">
              {(block.content.options || []).map((option: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={`quiz-${block.id}`}
                    checked={block.content.correctAnswer === idx}
                    onChange={() => onUpdateContent({ correctAnswer: idx })}
                    className="w-4 h-4"
                  />
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => {
                      const newOptions = [...(block.content.options || [])];
                      newOptions[idx] = e.target.value;
                      onUpdateContent({ options: newOptions });
                    }}
                    className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-3 py-1"
                    placeholder={`Option ${idx + 1}`}
                  />
                </div>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onUpdateContent({ options: [...(block.content.options || []), ''] })}
              className="mt-3"
            >
              <Plus className="w-4 h-4 mr-1" /> Add Option
            </Button>
          </div>
        );
      
      case 'poll':
        return (
          <div className="bg-gray-50 dark:bg-gray-900 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4 text-gray-600">
              <List className="w-5 h-5" />
              <span className="font-semibold">Poll Block</span>
            </div>
            <input
              type="text"
              value={block.content.question || ''}
              onChange={(e) => onUpdateContent({ question: e.target.value })}
              className="w-full mb-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2"
              placeholder="Poll question..."
            />
            <div className="space-y-2">
              {(block.content.options || []).map((option: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => {
                      const newOptions = [...(block.content.options || [])];
                      newOptions[idx] = e.target.value;
                      onUpdateContent({ options: newOptions });
                    }}
                    className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-3 py-1"
                    placeholder={`Option ${idx + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-500">
            <p className="font-medium capitalize">{block.type} Block</p>
            <p className="text-sm">This block type is coming soon!</p>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative group rounded-lg transition-all ${
        isSelected 
          ? 'ring-2 ring-primary-500' 
          : 'hover:bg-gray-50 dark:hover:bg-gray-900'
      }`}
      onClick={onSelect}
    >
      {/* Block Controls */}
      <div className={`absolute -left-10 top-0 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity ${
        isSelected ? 'opacity-100' : ''
      }`}>
        <button
          onClick={(e) => { e.stopPropagation(); onMoveUp(); }}
          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
        >
          <ChevronRight className="w-4 h-4 rotate-[-90deg]" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="p-1 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-500 rounded"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onMoveDown(); }}
          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
        >
          <ChevronRight className="w-4 h-4 rotate-90" />
        </button>
      </div>

      {/* Block Content */}
      <div className="p-4">
        {renderBlockContent()}
      </div>

      {/* Add Block Below Button */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <div className="relative">
          <button
            onClick={() => setShowAddMenu(!showAddMenu)}
            className="flex items-center gap-1 px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm shadow-sm hover:shadow-md transition-shadow"
          >
            <Plus className="w-3 h-3" />
            Add Block
          </button>
          
          {showAddMenu && (
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 z-50">
              <div className="p-2 max-h-80 overflow-y-auto">
                {BLOCK_MENU.map((category) => (
                  <div key={category.category} className="mb-3">
                    <div className="text-xs font-semibold text-gray-500 uppercase px-2 py-1">
                      {category.category}
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {category.items.map((item) => (
                        <button
                          key={item.type}
                          onClick={() => {
                            onAddBelow(item.type as BlogBlockType);
                            setShowAddMenu(false);
                          }}
                          className="flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                        >
                          <item.icon className="w-4 h-4" />
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Block Properties Component
function BlockProperties({ 
  block, 
  onUpdate 
}: { 
  block: BlogBlock;
  onUpdate: (updates: Partial<BlogBlock>) => void;
}) {
  const updateStyle = (styleUpdates: any) => {
    onUpdate({
      styles: { ...block.styles, ...styleUpdates }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          Block Properties
        </h3>
        <p className="text-sm text-gray-500 capitalize">{block.type} Block</p>
      </div>

      {/* Alignment */}
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
          Alignment
        </label>
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {['left', 'center', 'right'].map((align) => (
            <button
              key={align}
              onClick={() => updateStyle({ alignment: align })}
              className={`flex-1 px-3 py-1.5 text-sm rounded capitalize transition-colors ${
                block.styles?.alignment === align 
                  ? 'bg-white dark:bg-gray-700 shadow-sm' 
                  : 'hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {align}
            </button>
          ))}
        </div>
      </div>

      {/* Width */}
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
          Width
        </label>
        <select
          value={block.styles?.width || 'contained'}
          onChange={(e) => updateStyle({ width: e.target.value })}
          className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2"
        >
          <option value="full">Full Width</option>
          <option value="contained">Contained</option>
          <option value="narrow">Narrow</option>
        </select>
      </div>

      {/* Block-specific controls */}
      {block.type === 'heading' && (
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
            Heading Level
          </label>
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((level) => (
              <button
                key={level}
                onClick={() => onUpdate({ 
                  content: { ...block.content, level } 
                })}
                className={`flex-1 px-3 py-2 rounded-lg border ${
                  block.content.level === level 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                H{level}
              </button>
            ))}
          </div>
        </div>
      )}

      {block.type === 'callout' && (
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
            Callout Type
          </label>
          <select
            value={block.content.type || 'info'}
            onChange={(e) => onUpdate({ 
              content: { ...block.content, type: e.target.value } 
            })}
            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2"
          >
            <option value="info">Info</option>
            <option value="tip">Tip</option>
            <option value="warning">Warning</option>
            <option value="learning">Learning</option>
          </select>
          <input
            type="text"
            value={block.content.title || ''}
            onChange={(e) => onUpdate({ 
              content: { ...block.content, title: e.target.value } 
            })}
            className="w-full mt-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2"
            placeholder="Callout title (optional)"
          />
        </div>
      )}

      {block.type === 'button' && (
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
            Button Style
          </label>
          <select
            value={block.content.style || 'primary'}
            onChange={(e) => onUpdate({ 
              content: { ...block.content, style: e.target.value } 
            })}
            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2"
          >
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="outline">Outline</option>
          </select>
        </div>
      )}

      {block.type === 'list' && (
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
            List Type
          </label>
          <select
            value={block.content.type || 'bulleted'}
            onChange={(e) => onUpdate({ 
              content: { ...block.content, type: e.target.value } 
            })}
            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2"
          >
            <option value="bulleted">Bulleted</option>
            <option value="numbered">Numbered</option>
          </select>
        </div>
      )}

      {/* Background Color */}
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
          Background
        </label>
        <div className="grid grid-cols-5 gap-2">
          {['transparent', 'white', 'gray', 'blue', 'green', 'yellow', 'red', 'purple'].map((color) => (
            <button
              key={color}
              onClick={() => updateStyle({ backgroundColor: color === 'transparent' ? undefined : color })}
              className={`w-8 h-8 rounded-lg border-2 ${
                color === 'transparent' 
                  ? 'bg-transparent border-gray-300' 
                  : color === 'white'
                  ? 'bg-white border-gray-200'
                  : `bg-${color}-100 border-${color}-300`
              } ${block.styles?.backgroundColor === color ? 'ring-2 ring-primary-500' : ''}`}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { useBuilder } from '../store/builderStore';
import { X, Settings, Image as ImageIcon, Tag, Hash, Layout, Eye, Globe } from 'lucide-react';
import { ImageUploader } from '@/components/ui/ImageUploader';
import { supabase } from '@/lib/supabase';

export const PostSettings: React.FC = () => {
  const {
    title,
    setTitle,
    slug,
    setSlug,
    description,
    setDescription,
    featuredImage,
    setFeaturedImage,
    category,
    setCategory,
    tags,
    setTags,
    isFeatured,
    setIsFeatured,
    status,
    setStatus,
    togglePostSettings,
    contentType
  } = useBuilder();
  const [categories, setCategories] = React.useState<any[]>([]);

  React.useEffect(() => {
    const fetchCats = async () => {
      const { data } = await supabase.from('blog_categories').select('*').order('sort_order');
      if (data) setCategories(data);
    };
    fetchCats();
  }, []);

  const handleTagChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const value = e.currentTarget.value.trim();
      if (value && !tags.includes(value)) {
        setTags([...tags, value]);
        e.currentTarget.value = '';
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  return (
    <div className="fixed inset-y-0 right-0 w-[400px] bg-white dark:bg-gray-950 shadow-2xl border-l border-gray-200 dark:border-gray-800 z-[60] flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-white/50 dark:bg-gray-900/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
            <Settings className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h2 className="text-lg font-black text-gray-900 dark:text-white capitalize">
              {contentType} Settings
            </h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Metadata & Visibility
            </p>
          </div>
        </div>
        <button 
          onClick={togglePostSettings}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
        {/* Featured Image Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-black text-gray-900 dark:text-white uppercase tracking-widest">
            <ImageIcon className="w-4 h-4 text-primary-600" />
            Card Display Image
          </div>
          <ImageUploader 
            value={featuredImage}
            onChange={setFeaturedImage}
            className="w-full"
          />
          <p className="text-[11px] text-gray-400 font-medium italic">
            This image will be displayed on the blog listing card and as the header of the post.
          </p>
        </section>

        {/* Basic Info */}
        <section className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-2">
                Display Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                placeholder="Enter title..."
              />
            </div>

            <div>
              <label className="block text-xs font-black text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-2">
                URL Slug
              </label>
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-all font-mono"
                  placeholder="url-friendly-slug"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-2">
                Short Description (Excerpt)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-all font-medium h-32"
                placeholder="Brief summary for cards and SEO..."
              />
            </div>
          </div>
        </section>

        {/* Categorization */}
        <section className="space-y-6 pt-6 border-t border-gray-100 dark:border-gray-800">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-black text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-all appearance-none font-bold"
              >
                <option value="">No Category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${isFeatured ? 'bg-amber-500' : 'bg-gray-200 dark:bg-gray-800'}`}>
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${isFeatured ? 'translate-x-6' : ''}`} />
                </div>
                <input
                  type="checkbox"
                  className="hidden"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                />
                <span className="text-xs font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest group-hover:text-amber-500 transition-colors">
                  Featured Post
                </span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-2">
              Tags
            </label>
            <div className="space-y-3">
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  onKeyDown={handleTagChange}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-all"
                  placeholder="Press Enter to add tag..."
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span 
                    key={tag}
                    className="flex items-center gap-2 pl-3 pr-2 py-1.5 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full text-xs font-bold"
                  >
                    {tag}
                    <button 
                      onClick={() => removeTag(tag)}
                      className="p-0.5 hover:bg-primary-100 dark:hover:bg-primary-800 rounded-full transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Status */}
        <section className="pt-6 border-t border-gray-100 dark:border-gray-800">
          <label className="block text-xs font-black text-gray-600 dark:text-gray-400 uppercase tracking-widest mb-4">
            Publishing Status
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(['draft', 'published', 'archived'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  status === s
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-gray-50 dark:bg-gray-900 text-gray-400 border border-transparent hover:border-gray-200 dark:hover:border-gray-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
        <button
          onClick={togglePostSettings}
          className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
        >
          Close Settings
        </button>
      </div>
    </div>
  );
};

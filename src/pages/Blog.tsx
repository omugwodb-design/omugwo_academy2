import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { motion } from 'framer-motion';
import { 
  Search, Calendar, Clock, User, ArrowRight, Tag,
  BookOpen, TrendingUp
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Avatar } from '../components/ui/Avatar';
import { supabase } from '../lib/supabase';

// Categories will be loaded dynamically
const defaultCategories = [
  { id: 'all', label: 'All Posts' },
];


export const Blog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<any[]>(defaultCategories);
  const [availableTags, setAvailableTags] = useState<string[]>([]);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [dynamicPosts, setDynamicPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Load Categories
        const { data: catData } = await supabase
          .from('blog_categories')
          .select('*')
          .order('sort_order', { ascending: true });
        
        if (catData) {
          setCategories([
            { id: 'all', label: 'All Categories' },
            ...catData.map(c => ({ id: c.id, label: c.name }))
          ]);
        }

        // Load Posts
        // NOTE: The author:users join is intentionally omitted here.
        // Joining blog_posts with the users table via the anon key triggers
        // recursive RLS evaluation → PostgreSQL error code 54001 (stack depth exceeded).
        // Author name falls back to 'Omugwo Academy' in the normalisation below.
        const { data, error } = await supabase
          .from('blog_posts')
          .select(`
            *,
            category:blog_categories(name, slug, color)
          `)
          .eq('status', 'published')
          .order('published_at', { ascending: false });

        if (error) throw error;
        setDynamicPosts(data || []);

        // Extract unique tags
        if (data) {
          const tags = new Set<string>();
          data.forEach(p => {
            if (p.tags && Array.isArray(p.tags)) {
              p.tags.forEach((t: string) => tags.add(t));
            }
          });
          setAvailableTags(Array.from(tags).sort());
        }
      } catch (e) {
        console.error('Failed to load blog page data', e);
        setDynamicPosts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);


  // Normalize DB posts to a consistent shape
  const effectivePosts = dynamicPosts.map((p: any) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || '',
    content: p.content,
    // Support both 'image' (builderStore column) and 'featured_image' (schema column)
    image: p.image || p.featured_image || p.cover_image_url || '',
    categoryId: p.category_id,
    category: p.category?.name || 'Parenting',
    tags: p.tags || [],
    // author join removed (caused RLS recursion); fallback to metadata fields or default
    author: {
      name: p.author_name || p.author?.full_name || 'Omugwo Academy',
      avatar: p.author_avatar || p.author?.avatar_url || ''
    },
    date: p.published_at || p.created_at || new Date().toISOString(),
    readTime: p.read_time || 8,
    featured: p.is_featured || false,
  }));

  const filteredPosts = effectivePosts.filter((post: any) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || post.categoryId === activeCategory;
    const matchesTag = !activeTag || post.tags?.includes(activeTag);
    return matchesSearch && matchesCategory && matchesTag;
  });

  // Featured post: find one marked featured, fallback to most recent (only when 'All' is active)
  const featuredPost = effectivePosts.find((p: any) => p.featured) || (activeCategory === 'all' && !activeTag && !searchQuery ? effectivePosts[0] : null);
  const regularPosts = filteredPosts.filter(p => p.id !== featuredPost?.id);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-4">The Omugwo Journal</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Read. Understand. Return when you need to.
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Knowledge given at the right moment changes everything. These articles are written for families in the middle of it — expecting, newly delivered, or finding their way through the first year. Read what is useful now, bookmark what you will need later, and come back whenever the questions change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && activeCategory === 'all' && (
        <section className="py-8">
          <div className="max-w-screen-2xl mx-auto px-4 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Link to={`/blog/${featuredPost.slug}`}>
                <Card hover padding="none" className="overflow-hidden">
                  <div className="grid md:grid-cols-2">
                    <div className="relative h-64 md:h-full">
                      {featuredPost.image ? (
                        <img
                          src={featuredPost.image}
                          alt={featuredPost.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                          <BookOpen className="w-12 h-12 text-primary-200" />
                        </div>
                      )}
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <Badge className="mb-4 w-fit">Featured</Badge>
                      <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-4">
                        {featuredPost.title}
                      </h2>
                      <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                      <div className="flex items-center gap-4">
                        <Avatar src={featuredPost.author.avatar} name={featuredPost.author.name} size="sm" />
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{featuredPost.author.name}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(featuredPost.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} • {featuredPost.readTime} min read
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Filters */}
      <section className="py-8 border-b border-gray-100 sticky top-16 bg-white z-30">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto scrollbar-hide">
              <button
                onClick={() => {
                  setActiveTag(null);
                  setActiveCategory('all');
                }}
                className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  !activeTag && activeCategory === 'all'
                    ? 'bg-gray-900 text-white shadow-lg'
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                All Articles
              </button>
              
              {/* Dynamic Tags */}
              {availableTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => {
                    setActiveTag(tag);
                    setActiveCategory('all');
                  }}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    activeTag === tag 
                      ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' 
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
            
            <div className="w-full md:w-80 relative group">
              <Input
                placeholder="Search the journal..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 transition-all text-sm font-medium"
                leftIcon={<Search className="w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-12">
          {regularPosts.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link to={`/blog/${post.slug}`}>
                    <Card hover padding="none" className="h-full flex flex-col">
                      <div className="relative h-48 bg-gray-100">
                        {post.image ? (
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="w-8 h-8 text-gray-200" />
                          </div>
                        )}
                        <Badge className="absolute top-4 left-4 capitalize">
                          {post.category}
                        </Badge>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-2">
                            <Avatar src={post.author.avatar} name={post.author.name} size="sm" />
                            <span className="text-sm text-gray-600">{post.author.name.split(' ')[0]}</span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {post.readTime} min
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {regularPosts.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-black mb-4">Stay Updated</h2>
          <p className="text-primary-100 mb-8">
            Get the latest articles, tips, and resources delivered to your inbox weekly.
          </p>
          <form className="flex gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
            />
            <Button variant="secondary">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Plus, Search, Filter, Edit, Trash2, Eye, Archive,
  Star, BookOpen, FileText, Calendar, Tag, User
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { getBlogPosts, deleteBlogPost, BlogPost, getBlogCategories, BlogCategory } from '../../core/blog/blog-service';
import { supabase } from '../../lib/supabase';
import { toast } from 'react-hot-toast';
import { useConfirm } from '../../hooks/useConfirm';

export const AdminBlogs: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft' | 'archived'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedPosts, setSelectedPosts] = useState<Set<string>>(new Set());
  const { confirm, ConfirmDialog } = useConfirm();

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, []);

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      const { posts } = await getBlogPosts({
        status: filterStatus === 'all' ? undefined : filterStatus,
        limit: 100,
      });
      setPosts(posts);
    } catch (err) {
      console.error('Error fetching blog posts:', err);
      toast.error('Failed to load blog posts');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const cats = await getBlogCategories();
      setCategories(cats);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || post.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || post.category_id === filterCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const toggleSelectPost = (id: string) => {
    setSelectedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const handleDelete = async (id: string) => {
    const confirmed = await confirm({
      title: 'Delete Blog Post',
      description: 'Are you sure you want to delete this blog post? This action cannot be undone.',
      confirmText: 'Delete',
      danger: true,
    });
    if (!confirmed) return;
    try {
      await deleteBlogPost(id);
      toast.success('Blog post deleted');
      fetchPosts();
    } catch (err) {
      console.error('Error deleting post:', err);
      toast.error('Failed to delete post');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge variant="success">Published</Badge>;
      case 'draft':
        return <Badge variant="warning">Draft</Badge>;
      case 'archived':
        return <Badge variant="default">Archived</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Blog Posts</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your blog content</p>
        </div>
        <Link to="/admin/blogs/new">
          <Button leftIcon={<Plus className="w-4 h-4" />}>
            Create Post
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="p-5 flex flex-col justify-between relative overflow-hidden group bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 hover:-translate-y-1 transition duration-300 shadow-sm hover:shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-500/20 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{posts.length}</p>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">Total Posts</p>
            </div>
          </div>
        </Card>
        <Card className="p-5 flex flex-col justify-between relative overflow-hidden group bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 hover:-translate-y-1 transition duration-300 shadow-sm hover:shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-500/20 rounded-2xl flex items-center justify-center text-green-600 dark:text-green-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                {posts.filter(p => p.status === 'published').length}
              </p>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">Published</p>
            </div>
          </div>
        </Card>
        <Card className="p-5 flex flex-col justify-between relative overflow-hidden group bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 hover:-translate-y-1 transition duration-300 shadow-sm hover:shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-500/20 rounded-2xl flex items-center justify-center text-yellow-600 dark:text-yellow-400">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                {posts.filter(p => p.status === 'draft').length}
              </p>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">Drafts</p>
            </div>
          </div>
        </Card>
        <Card className="p-5 flex flex-col justify-between relative overflow-hidden group bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 hover:-translate-y-1 transition duration-300 shadow-sm hover:shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Eye className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                {posts.reduce((sum, p) => sum + (p.view_count || 0), 0).toLocaleString()}
              </p>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">Total Views</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6 bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Posts Table */}
      <Card className="overflow-hidden bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-100/50 dark:border-gray-800/80 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50/80 dark:bg-gray-800/80 border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="px-5 py-4 text-left">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 accent-primary-600"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedPosts(new Set(filteredPosts.map(p => p.id)));
                      } else {
                        setSelectedPosts(new Set());
                      }
                    }}
                  />
                </th>
                <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Post</th>
                <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Author</th>
                <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Views</th>
                <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Featured</th>
                <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-5 py-4 text-left text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60">
              {filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-800 accent-primary-600"
                      checked={selectedPosts.has(post.id)}
                      onChange={() => toggleSelectPost(post.id)}
                    />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={post.image || '/images/blog/placeholder.svg'}
                        alt={post.title}
                        className="w-12 h-12 rounded-xl object-cover ring-1 ring-gray-100 dark:ring-gray-800/60 shadow-sm"
                      />
                      <div>
                        <p className="font-bold text-sm text-gray-900 dark:text-white mb-0.5">{post.title}</p>
                        <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400 line-clamp-1">
                          {post.excerpt || 'No excerpt'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                    {post.author?.full_name || 'Unknown'}
                  </td>
                  <td className="px-5 py-4">
                    {post.category && (
                      <span
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium"
                        style={{ backgroundColor: `${post.category.color}20`, color: post.category.color }}
                      >
                        {post.category.name}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                    {(post.view_count || 0).toLocaleString()}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={async () => {
                        try {
                          const { error } = await supabase
                            .from('blog_posts')
                            .update({ is_featured: !post.is_featured })
                            .eq('id', post.id);
                          if (error) throw error;
                          toast.success(post.is_featured ? 'Post unfeatured' : 'Post featured');
                          fetchPosts();
                        } catch (err) {
                          console.error('Error toggling featured:', err);
                          toast.error('Failed to update featured status');
                        }
                      }}
                      className={`p-2 rounded-xl transition-all ${
                        post.is_featured 
                          ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30' 
                          : 'bg-gray-50 dark:bg-gray-800 text-gray-300 hover:text-amber-500'
                      }`}
                      title={post.is_featured ? 'Remove from featured' : 'Mark as featured'}
                    >
                      <Star className={`w-4 h-4 ${post.is_featured ? 'fill-current' : ''}`} />
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    {getStatusBadge(post.status)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link to={`/blog/${post.slug}`} target="_blank">
                        <button className="p-2 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl text-gray-500 dark:text-gray-400 transition-colors" title="View Post">
                          <Eye className="w-4 h-4" />
                        </button>
                      </Link>
                      <Link to={`/admin/blogs/${post.id}/edit`}>
                        <button className="p-2 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl text-gray-500 dark:text-gray-400 transition-colors" title="Edit Post">
                          <Edit className="w-4 h-4" />
                        </button>
                      </Link>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-2 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-xl text-red-500 transition-colors"
                        title="Delete Post"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isLoading ? (
          <div className="text-center py-20">
            <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500">Loading posts...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No blog posts found</p>
            <Link to="/admin/blogs/new">
              <Button className="mt-4" leftIcon={<Plus className="w-4 h-4" />}>
                Create First Post
              </Button>
            </Link>
          </div>
        ) : null}
      </Card>
      {ConfirmDialog}
    </div>
  );
};

export default AdminBlogs;

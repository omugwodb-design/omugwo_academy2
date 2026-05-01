import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar, User, Clock, ArrowLeft, Share2, Bookmark,
  Facebook, Twitter, Linkedin, Link as LinkIcon, ChevronRight, Home
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { getBlogPostBySlug, BlogPost as BlogPostType, incrementBlogViewCount } from '../core/blog/blog-service';
import { BlockRenderer } from '../core/content-builder/components/BlockRenderer';
import { EndOfArticleCTA } from '../components/blog/EndOfArticleCTA';
import { toast } from 'react-hot-toast';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchPost(slug);
    }
  }, [slug]);

  const fetchPost = async (postSlug: string) => {
    try {
      setIsLoading(true);
      const data = await getBlogPostBySlug(postSlug);
      if (data) {
        setPost(data);
        // Increment view count
        incrementBlogViewCount(data.id).catch(console.error);
      } else {
        toast.error('Blog post not found');
        navigate('/blog');
      }
    } catch (err) {
      console.error('Error fetching blog post:', err);
      toast.error('Failed to load blog post');
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = async (platform?: string) => {
    const url = window.location.href;
    const title = post?.title || 'Omugwo Academy Blog';
    
    if (platform === 'copy') {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard');
      return;
    }

    const shareUrls: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    };

    if (platform && shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    } else if (navigator.share) {
      navigator.share({ title, url });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-6">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog">
            <Button leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const publishDate = new Date(post.published_at || post.created_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const readTime = Math.max(1, Math.ceil(JSON.stringify(post.content).split(' ').length / 200));

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Breadcrumbs */}
      <div className="bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs font-medium text-gray-500 overflow-x-auto whitespace-nowrap">
            <Link to="/" className="hover:text-primary-600 flex items-center gap-1">
              <Home className="w-3 h-3" /> Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/blog" className="hover:text-primary-600">Blog</Link>
            {post.category && (
              <>
                <ChevronRight className="w-3 h-3" />
                <Link to={`/blog?category=${post.category.slug}`} className="hover:text-primary-600">
                  {post.category.name}
                </Link>
              </>
            )}
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-900 dark:text-white truncate max-w-[200px]">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <header className="pt-8 pb-12 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl"
          >
            {/* Category */}
            {post.category && (
              <Link to={`/blog?category=${post.category.slug}`}>
                <span
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium mb-6 hover:opacity-80 transition-opacity"
                  style={{
                    backgroundColor: `${post.category.color}20`,
                    color: post.category.color
                  }}
                >
                  {post.category.name}
                </span>
              </Link>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-5xl">
                {post.excerpt}
              </p>
            )}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Avatar
                  src={post.author?.avatar_url}
                  name={post.author?.full_name || 'Omugwo Academy'}
                  size="sm"
                />
                <span className="font-medium text-gray-900 dark:text-white">
                  {post.author?.full_name || 'Omugwo Academy'}
                </span>
              </div>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {publishDate}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {readTime} min read
              </span>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Featured Image — Contained, not full width */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
      >
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800">
          <img
            src={(post as any).image || (post as any).featured_image || "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1600"}
            alt={post.title}
            className="w-full h-auto object-cover max-h-[600px]"
          />
        </div>
      </motion.div>

      {/* Article Content — two-column layout on large screens */}
      <article className="pb-16 text-balance">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Main content column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:flex-1 min-w-0 prose prose-2xl prose-gray dark:prose-invert max-w-none"
            >
              {post.content?.blocks && post.content.blocks.length > 0 ? (
                <div className="space-y-4 not-prose">
                  {post.content.blocks.map((block: any, index: number) => (
                    <BlockRenderer
                      key={block.id || index}
                      block={block}
                      isPreview={true}
                    />
                  ))}
                </div>
              ) : post.content && typeof post.content === 'string' ? (
                <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
                  {post.content as unknown as string}
                </div>
              ) : null}

              {/* Category-based end-of-article CTA */}
              <EndOfArticleCTA
                categorySlug={post.category?.slug}
                categoryName={post.category?.name}
              />
            </motion.div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <Link key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`}>
                      <Badge variant="default" size="sm">#{tag}</Badge>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Share */}
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Share this article
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleShare('twitter')}
                    className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg text-gray-600 hover:text-blue-600 transition-colors"
                    title="Share on Twitter"
                  >
                    <Twitter className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleShare('facebook')}
                    className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg text-gray-600 hover:text-blue-600 transition-colors"
                    title="Share on Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleShare('linkedin')}
                    className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg text-gray-600 hover:text-blue-600 transition-colors"
                    title="Share on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleShare('copy')}
                    className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg text-gray-600 transition-colors"
                    title="Copy link"
                  >
                    <LinkIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-80 xl:w-96 shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Author Card */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">About the Author</h3>
                <div className="flex items-start gap-4">
                  <Avatar src={post.author?.avatar_url} name={post.author?.full_name || 'Omugwo Academy'} size="lg" />
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{post.author?.full_name || 'Omugwo Academy'}</p>
                    <p className="text-sm text-gray-500 mt-1">Maternal health expert and educator</p>
                  </div>
                </div>
              </div>

              {/* Tags in sidebar */}
              {post.tags && post.tags.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Topics</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map(tag => (
                      <Link key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`}>
                        <Badge variant="default" size="sm">#{tag}</Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Share sidebar */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Share</h3>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleShare('twitter')} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors">
                    <Twitter className="w-4 h-4" /> Twitter
                  </button>
                  <button onClick={() => handleShare('linkedin')} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors">
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </button>
                </div>
                <button onClick={() => handleShare('copy')} className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <LinkIcon className="w-4 h-4" /> Copy link
                </button>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
};

export default BlogPost;

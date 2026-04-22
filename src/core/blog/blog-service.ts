import { supabase } from '../../lib/supabase';

// ============================================
// BLOG POSTS
// ============================================

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: { blocks: any[] };
  author_id?: string;
  author?: { full_name: string; avatar_url?: string };
  status: 'draft' | 'published' | 'archived';
  /** Primary image column (was previously 'featured_image', standardized to 'image') */
  image?: string;
  /** Legacy alias kept for backward compat */
  featured_image?: string;
  is_featured?: boolean;
  category_id?: string;
  category?: { name: string; slug: string; color: string };
  tags: string[];
  meta_title?: string;
  meta_description?: string;
  read_time?: number;
  view_count: number;
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateBlogPostInput {
  title: string;
  slug: string;
  excerpt?: string;
  content: { blocks: any[] };
  status?: 'draft' | 'published' | 'archived';
  featured_image?: string;
  category_id?: string;
  tags?: string[];
  meta_title?: string;
  meta_description?: string;
}

export const getBlogPosts = async (options?: {
  status?: 'draft' | 'published' | 'archived';
  category?: string;
  tag?: string;
  author?: string;
  limit?: number;
  offset?: number;
  search?: string;
}): Promise<{ posts: BlogPost[]; count: number }> => {
  let query = supabase
    .from('blog_posts')
    .select(`
      *,
      author:users(full_name, avatar_url),
      category:blog_categories(name, slug, color)
    `, { count: 'exact' });

  if (options?.status) {
    query = query.eq('status', options.status);
  }

  if (options?.category) {
    query = query.eq('category.slug', options.category);
  }

  if (options?.tag) {
    query = query.contains('tags', [options.tag]);
  }

  if (options?.author) {
    query = query.eq('author_id', options.author);
  }

  if (options?.search) {
    query = query.or(`title.ilike.%${options.search}%,excerpt.ilike.%${options.search}%`);
  }

  query = query.order('published_at', { ascending: false });

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  if (options?.offset) {
    query = query.range(options.offset, options.offset + (options.limit || 10) - 1);
  }

  const { data, error, count } = await query;

  if (error) throw error;

  return { posts: data as BlogPost[] || [], count: count || 0 };
};

export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  const { data, error } = await supabase
    .from('blog_posts')
    .select(`
      *,
      author:users(full_name),
      category:blog_categories(name, slug, color)
    `)
    .eq('slug', slug)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }

  return data as BlogPost;
};

export const createBlogPost = async (input: CreateBlogPostInput): Promise<BlogPost> => {
  const { data, error } = await supabase
    .from('blog_posts')
    .insert({
      ...input,
      published_at: input.status === 'published' ? new Date().toISOString() : null,
    })
    .select(`
      *,
      author:users(full_name),
      category:blog_categories(name, slug, color)
    `)
    .single();

  if (error) throw error;
  return data as BlogPost;
};

export const updateBlogPost = async (id: string, input: Partial<CreateBlogPostInput>): Promise<BlogPost> => {
  const updates: any = { ...input };
  
  // If publishing for the first time, set published_at
  if (input.status === 'published') {
    const { data: current } = await supabase
      .from('blog_posts')
      .select('status, published_at')
      .eq('id', id)
      .single();
    
    if (current && current.status !== 'published' && !current.published_at) {
      updates.published_at = new Date().toISOString();
    }
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .update(updates)
    .eq('id', id)
    .select(`
      *,
      author:users(full_name),
      category:blog_categories(name, slug, color)
    `)
    .single();

  if (error) throw error;
  return data as BlogPost;
};

export const deleteBlogPost = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('blog_posts')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const incrementBlogViewCount = async (id: string): Promise<void> => {
  await supabase.rpc('increment_blog_view', { post_id: id });
};

// ============================================
// BLOG CATEGORIES
// ============================================

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  color: string;
  icon?: string;
  sort_order: number;
  created_at: string;
}

export const getBlogCategories = async (): Promise<BlogCategory[]> => {
  const { data, error } = await supabase
    .from('blog_categories')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return data as BlogCategory[] || [];
};

export const createBlogCategory = async (input: Omit<BlogCategory, 'id' | 'created_at'>): Promise<BlogCategory> => {
  const { data, error } = await supabase
    .from('blog_categories')
    .insert(input)
    .select()
    .single();

  if (error) throw error;
  return data as BlogCategory;
};

export const updateBlogCategory = async (id: string, input: Partial<BlogCategory>): Promise<BlogCategory> => {
  const { data, error } = await supabase
    .from('blog_categories')
    .update(input)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as BlogCategory;
};

export const deleteBlogCategory = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('blog_categories')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// ============================================
// BLOG LAYOUTS
// ============================================

export interface BlogLayout {
  id: string;
  name: string;
  description?: string;
  layout_type: 'standard' | 'magazine' | 'minimal' | 'hero' | 'split';
  thumbnail?: string;
  config: {
    showFeaturedImage?: boolean;
    featuredImagePosition?: 'top' | 'hero' | 'fullwidth' | 'split';
    showAuthor?: boolean;
    showDate?: boolean;
    showCategory?: boolean;
    showTags?: boolean;
    showShareButtons?: boolean;
    contentWidth?: string;
    sidebar?: boolean;
    sidebarPosition?: 'left' | 'right';
    sidebarWidgets?: string[];
    typography?: 'default' | 'large';
    overlayText?: boolean;
    featuredImageHeight?: string;
    splitRatio?: string;
  };
  is_default: boolean;
  is_system: boolean;
  created_at: string;
  updated_at: string;
}

export const getBlogLayouts = async (): Promise<BlogLayout[]> => {
  const { data, error } = await supabase
    .from('blog_layouts')
    .select('*')
    .order('is_default', { ascending: false })
    .order('name');

  if (error) throw error;
  return data as BlogLayout[] || [];
};

export const getBlogLayoutById = async (id: string): Promise<BlogLayout | null> => {
  const { data, error } = await supabase
    .from('blog_layouts')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }

  return data as BlogLayout;
};

export const createBlogLayout = async (input: Omit<BlogLayout, 'id' | 'created_at' | 'updated_at'>): Promise<BlogLayout> => {
  const { data, error } = await supabase
    .from('blog_layouts')
    .insert(input)
    .select()
    .single();

  if (error) throw error;
  return data as BlogLayout;
};

export const updateBlogLayout = async (id: string, input: Partial<BlogLayout>): Promise<BlogLayout> => {
  const { data, error } = await supabase
    .from('blog_layouts')
    .update(input)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as BlogLayout;
};

export const deleteBlogLayout = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('blog_layouts')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// ============================================
// BLOG POST LAYOUT ASSIGNMENT
// ============================================

export const assignLayoutToPost = async (postId: string, layoutId: string, customConfig?: object): Promise<void> => {
  const { error } = await supabase
    .from('blog_post_layouts')
    .upsert({
      post_id: postId,
      layout_id: layoutId,
      custom_config: customConfig || {},
    }, {
      onConflict: 'post_id'
    });

  if (error) throw error;
};

export const getPostLayout = async (postId: string): Promise<{ layout: BlogLayout; customConfig: object } | null> => {
  const { data, error } = await supabase
    .from('blog_post_layouts')
    .select(`
      custom_config,
      layout:blog_layouts(*)
    `)
    .eq('post_id', postId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }

  return {
    layout: data.layout as unknown as BlogLayout,
    customConfig: data.custom_config,
  };
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 100);
};

export const ensureUniqueSlug = async (slug: string, excludeId?: string): Promise<string> => {
  let uniqueSlug = slug;
  let counter = 1;

  while (true) {
    const query = supabase
      .from('blog_posts')
      .select('id')
      .eq('slug', uniqueSlug);
    
    if (excludeId) {
      query.neq('id', excludeId);
    }

    const { data } = await query.single();
    
    if (!data) break;
    
    uniqueSlug = `${slug}-${counter}`;
    counter++;
  }

  return uniqueSlug;
};

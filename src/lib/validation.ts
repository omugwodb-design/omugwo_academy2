import { z } from 'zod';

/**
 * User validation schemas
 */
export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email('Invalid email address'),
  firstName: z.string().min(1, 'First name is required').max(100),
  lastName: z.string().min(1, 'Last name is required').max(100),
  role: z.enum(['student', 'instructor', 'admin', 'moderator']),
  avatar: z.string().url().optional().nullable(),
  bio: z.string().max(500).optional().nullable(),
  phone: z.string().regex(/^\+?[\d\s-]{10,20}$/, 'Invalid phone number').optional().nullable(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

export const userCreateSchema = userSchema.omit({ id: true, createdAt: true, updatedAt: true });
export const userUpdateSchema = userCreateSchema.partial();

export const passwordSchema = z.object({
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must be less than 128 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

/**
 * Course validation schemas
 */
export const courseSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3, 'Title must be at least 3 characters').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters').max(5000),
  shortDescription: z.string().max(500).optional().nullable(),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens only'),
  price: z.number().min(0, 'Price cannot be negative').max(1000000),
  comparePrice: z.number().min(0).optional().nullable(),
  currency: z.string().default('NGN'),
  thumbnail: z.string().url().optional().nullable(),
  previewVideo: z.string().url().optional().nullable(),
  instructorId: z.string().uuid(),
  category: z.string().min(1),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  duration: z.number().min(0).optional(), // in minutes
  language: z.string().default('en'),
  tags: z.array(z.string()).optional(),
  requirements: z.array(z.string()).optional(),
  outcomes: z.array(z.string()).optional(),
  seoTitle: z.string().max(70).optional().nullable(),
  seoDescription: z.string().max(160).optional().nullable(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
  publishedAt: z.string().datetime().optional().nullable(),
});

export const courseCreateSchema = courseSchema.omit({ id: true, createdAt: true, updatedAt: true, publishedAt: true });
export const courseUpdateSchema = courseCreateSchema.partial();

/**
 * Lesson/Module validation schemas
 */
export const lessonSchema = z.object({
  id: z.string().uuid(),
  courseId: z.string().uuid(),
  moduleId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional().nullable(),
  content: z.string().max(50000).optional().nullable(),
  videoUrl: z.string().url().optional().nullable(),
  duration: z.number().min(0).optional(), // in minutes
  order: z.number().int().min(0),
  type: z.enum(['video', 'text', 'quiz', 'assignment', 'download']),
  isFree: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  attachments: z.array(z.object({
    name: z.string(),
    url: z.string().url(),
    size: z.number(),
    type: z.string(),
  })).optional(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

export const moduleSchema = z.object({
  id: z.string().uuid(),
  courseId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional().nullable(),
  order: z.number().int().min(0),
  isPublished: z.boolean().default(false),
  lessons: z.array(lessonSchema).optional(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

/**
 * Enrollment validation schemas
 */
export const enrollmentSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  courseId: z.string().uuid(),
  status: z.enum(['active', 'completed', 'suspended', 'cancelled']).default('active'),
  progress: z.number().min(0).max(100).default(0),
  enrolledAt: z.string().datetime(),
  completedAt: z.string().datetime().optional().nullable(),
  expiresAt: z.string().datetime().optional().nullable(),
  lastAccessedAt: z.string().datetime().optional().nullable(),
  paymentId: z.string().uuid().optional().nullable(),
});

/**
 * Payment validation schemas
 */
export const paymentSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  courseId: z.string().uuid().optional().nullable(),
  webinarId: z.string().uuid().optional().nullable(),
  amount: z.number().positive(),
  currency: z.string().default('NGN'),
  provider: z.enum(['paystack', 'stripe', 'bank_transfer']),
  providerReference: z.string().optional().nullable(),
  status: z.enum(['pending', 'processing', 'completed', 'failed', 'refunded', 'cancelled']).default('pending'),
  metadata: z.record(z.unknown()).optional(),
  callbackUrl: z.string().url().optional().nullable(),
  createdAt: z.string().datetime().optional(),
  completedAt: z.string().datetime().optional().nullable(),
});

export const paymentInitSchema = z.object({
  email: z.string().email(),
  amount: z.number().positive(),
  currency: z.string().default('NGN'),
  courseId: z.string().uuid().optional(),
  webinarId: z.string().uuid().optional(),
  metadata: z.record(z.unknown()).optional(),
  callbackUrl: z.string().url().optional(),
});

/**
 * Webinar validation schemas
 */
export const webinarSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3).max(200),
  description: z.string().min(10).max(5000),
  instructorId: z.string().uuid(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  maxParticipants: z.number().int().min(1).optional().nullable(),
  price: z.number().min(0).default(0),
  currency: z.string().default('NGN'),
  meetingUrl: z.string().url().optional().nullable(),
  recordingUrl: z.string().url().optional().nullable(),
  status: z.enum(['scheduled', 'live', 'ended', 'cancelled']).default('scheduled'),
  isRecorded: z.boolean().default(false),
  thumbnail: z.string().url().optional().nullable(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
}).refine((data) => new Date(data.endTime) > new Date(data.startTime), {
  message: 'End time must be after start time',
  path: ['endTime'],
});

/**
 * Community/Forum validation schemas
 */
export const postSchema = z.object({
  id: z.string().uuid(),
  authorId: z.string().uuid(),
  title: z.string().min(3).max(300),
  content: z.string().min(1).max(10000),
  categoryId: z.string().uuid().optional().nullable(),
  tags: z.array(z.string()).max(5).optional(),
  isPinned: z.boolean().default(false),
  isLocked: z.boolean().default(false),
  likes: z.number().int().min(0).default(0),
  views: z.number().int().min(0).default(0),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

export const commentSchema = z.object({
  id: z.string().uuid(),
  postId: z.string().uuid(),
  authorId: z.string().uuid(),
  content: z.string().min(1).max(5000),
  parentId: z.string().uuid().optional().nullable(), // for nested comments
  likes: z.number().int().min(0).default(0),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

/**
 * Contact/Newsletter validation schemas
 */
export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(3).max(200),
  message: z.string().min(10).max(5000),
});

export const newsletterSchema = z.object({
  email: z.string().email(),
  firstName: z.string().max(100).optional(),
  interests: z.array(z.string()).optional(),
});

/**
 * Cart validation schemas
 */
export const cartItemSchema = z.object({
  courseId: z.string().uuid(),
  quantity: z.number().int().min(1).default(1),
  price: z.number().positive(),
  currency: z.string(),
});

export const cartSchema = z.object({
  items: z.array(cartItemSchema),
  couponCode: z.string().optional().nullable(),
  discountAmount: z.number().min(0).default(0),
});

/**
 * UUID param validation (for URL params)
 */
export const uuidParamSchema = z.object({
  id: z.string().uuid('Invalid ID format'),
});

/**
 * Pagination validation
 */
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  search: z.string().max(100).optional(),
});

/**
 * File upload validation
 */
export const fileUploadSchema = z.object({
  file: z.instanceof(File).refine(
    (file) => file.size <= 50 * 1024 * 1024,
    'File size must be less than 50MB'
  ).refine(
    (file) => ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'application/pdf'].includes(file.type),
    'Invalid file type. Allowed: JPEG, PNG, WebP, MP4, PDF'
  ),
});

// Export types
type User = z.infer<typeof userSchema>;
type Course = z.infer<typeof courseSchema>;
type Payment = z.infer<typeof paymentSchema>;
type Webinar = z.infer<typeof webinarSchema>;
type Post = z.infer<typeof postSchema>;
type CartItem = z.infer<typeof cartItemSchema>;

export type { User, Course, Payment, Webinar, Post, CartItem };

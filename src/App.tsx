import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Layout } from './components/layout';
import { BrandingProvider } from './components/branding/BrandingProvider';
import { ProtectedRoute } from './components/ProtectedRoute';
import { SupabaseAuthProvider } from './components/auth/SupabaseAuthProvider';
import ErrorBoundary from './components/ErrorBoundary';
import { queryClient } from './lib/query-client';
import logger from './lib/logger';

import {
  Home, About, Courses, CourseDetail, Dashboard, MyCourses,
  Login, Register, ForgotPassword, ResetPassword, PremiumLearningExperience, Community, Webinars,
  Contact, Blog, BlogPost, Podcast, Cart, Checkout, CheckoutSuccess,
  Certificate, VerifyCertificate, PrivacyPolicy, TermsOfService,
  RefundPolicy, Team, Careers, DynamicSitePage, SmartHome, CompleteAccount, InvitePage,
  LearningPathDetail, DrMegor, Service, MeetUs
} from './pages/index';
import { MomsCourse, DadsCourse, EssentialCourse, FreeMiniCourse } from './pages/courses/index';
import {
  AdminDashboard, AdminCourses, AdminUsers, AdminPayments,
  AdminWebinars, AdminCommunity, AdminLeads, AdminCertificates,
  AdminSettings, AdminCourseEditor, AdminCoupons, AdminFunnels, AdminCourseAnalytics, AdminSystemeIntegration,
  AdminBlogs, AdminBlogEditor, AdminContentBuilder, AdminEmails, AdminFunnelAnalytics,
  AdminLearningPaths
} from './pages/admin/index';
import { SiteBuilder } from './core/sitebuilder/site-builder';
import { CommunityApp } from './pages/community/CommunityApp';
import { WebinarSystem } from './pages/webinars/WebinarSystem';
import { AuthEventHandler } from './components/auth/AuthEventHandler';

// Course Layout Imports
import { CinematicCoursePage } from './pages/course-layouts/CinematicLayout';
import { PlayfulLayout } from './pages/course-layouts/PlayfulLayout';
import { MinimalistLayout } from './pages/course-layouts/MinimalistLayout';
import { TechLayout } from './pages/course-layouts/TechLayout';
import { LuxuryLayout } from './pages/course-layouts/LuxuryLayout';
import { StorytellingLayout } from './pages/course-layouts/StorytellingLayout';
import { CulturalLayout } from './pages/course-layouts/CulturalLayout';
import { ScientificLayout } from './pages/course-layouts/ScientificLayout';
import { AppDashboardLayout } from './pages/course-layouts/AppDashboardLayout';
import { SalesFocusedLayout } from './pages/course-layouts/SalesFocusedLayout';

const ScrollToTop: React.FC = () => {
  const { pathname, search } = useLocation();
  const prevPathnameRef = React.useRef<string | null>(null);

  useEffect(() => {
    // Persist the previous pathname so <BackBreadcrumb /> can show
    // a meaningful "Back to <previous page>" label and resolve true
    // referrer-aware back navigation. We deliberately ignore search
    // and hash here — only the page boundary matters.
    if (prevPathnameRef.current && prevPathnameRef.current !== pathname) {
      try {
        sessionStorage.setItem('__omugwo_prev_path', prevPathnameRef.current);
      } catch {
        // sessionStorage may be blocked (private mode) — silently no-op.
      }
    }
    prevPathnameRef.current = pathname;
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        logger.error('Application error caught by ErrorBoundary', error, { errorInfo });
      }}
    >
      <QueryClientProvider client={queryClient}>
        <SupabaseAuthProvider>
          <BrandingProvider>
            <Router>
              <ScrollToTop />
              <AuthEventHandler />
              <Layout>
                <Routes>
                  {/* ─── Public Routes ─── */}
                  <Route path="/" element={<SmartHome />} />
                  <Route path="/about" element={<DynamicSitePage fallback={<About />} pageType="about" />} />
                  <Route path="/courses" element={<DynamicSitePage fallback={<Courses />} pageType="courses" />} />
                  <Route path="/community" element={<DynamicSitePage fallback={<CommunityApp />} pageType="community" />} />
                  <Route path="/webinars" element={<DynamicSitePage fallback={<Webinars />} pageType="webinars" />} />
                  <Route path="/contact" element={<DynamicSitePage fallback={<Contact />} pageType="contact" />} />
                  {/* Legacy /contact-us URL — redirect to /contact */}
                  <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
                  <Route path="/drmegor" element={<DrMegor />} />
                  <Route path="/service" element={<Service />} />
                  <Route path="/meet-us" element={<MeetUs />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPost />} />
                  <Route path="/podcast" element={<DynamicSitePage fallback={<Podcast />} pageType="podcast" />} />
                  <Route path="/faq" element={<DynamicSitePage pageType="custom" />} />
                  <Route path="/share-your-story" element={<DynamicSitePage pageType="custom" />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                  <Route path="/terms" element={<TermsOfService />} />
                  <Route path="/refund" element={<RefundPolicy />} />
                  <Route path="/team" element={<Team />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/certificate/:certificateNumber" element={<Certificate />} />
                  <Route path="/verify-certificate" element={<VerifyCertificate />} />

                  {/* ─── Course Showcase Pages ─── */}
                  <Route path="/showcase/course-cinematic" element={<CinematicCoursePage />} />
                  <Route path="/showcase/course-playful" element={<PlayfulLayout />} />
                  <Route path="/showcase/course-minimalist" element={<MinimalistLayout />} />
                  <Route path="/showcase/course-tech" element={<TechLayout />} />
                  <Route path="/showcase/course-luxury" element={<LuxuryLayout />} />
                  <Route path="/showcase/course-storytelling" element={<StorytellingLayout />} />
                  <Route path="/showcase/course-app" element={<AppDashboardLayout />} />
                  <Route path="/showcase/course-sales-focused" element={<SalesFocusedLayout />} />
                  <Route path="/showcase/course-cultural" element={<CulturalLayout />} />
                  <Route path="/showcase/course-scientific" element={<ScientificLayout />} />

                  {/* ─── Invite page (no layout) ─── */}
                  <Route path="/invite" element={<InvitePage />} />

                  {/* ─── Dynamic Site Builder Pages ─── */}
                  <Route path="/p/:slug" element={<DynamicSitePage />} />

                  {/* Hardcoded Course Pages */}
                  <Route path="/courses/moms-course" element={<MomsCourse />} />
                  <Route path="/courses/dads-course" element={<DadsCourse />} />
                  <Route path="/courses/essential-course" element={<EssentialCourse />} />
                  <Route path="/courses/free-mini-course" element={<FreeMiniCourse />} />

                  {/* Public Course Detail Page */}
                  <Route path="/courses/:courseId" element={<CourseDetail />} />

                  {/* Learning Path Detail Page */}
                  <Route path="/learning-paths/:slug" element={<LearningPathDetail />} />

                  {/* Course Student Preview (Instructor/Admin) */}
                  <Route element={<ProtectedRoute allowedRoles={['instructor', 'admin', 'super_admin']} />}>
                    <Route path="/course-preview/:courseId" element={<PremiumLearningExperience />} />
                    <Route path="/course-preview/:courseId/:lessonId" element={<PremiumLearningExperience />} />
                  </Route>

                  {/* ─── Student / Instructor Dashboard ─── */}
                  <Route element={<ProtectedRoute allowedRoles={['student', 'instructor', 'admin', 'super_admin']} />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/my-courses" element={<MyCourses />} />
                  </Route>

                  {/* ─── Checkout flow ─── */}
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/checkout/:courseId" element={<Checkout />} />
                  <Route path="/checkout/success" element={<CheckoutSuccess />} />
                  <Route path="/complete-account" element={<CompleteAccount />} />

                  {/* ─── Learning experience ─── */}
                  <Route element={<ProtectedRoute allowedRoles={['student', 'instructor', 'admin', 'super_admin']} />}>
                    <Route path="/learn/:courseId" element={<PremiumLearningExperience />} />
                    <Route path="/learn/:courseId/:lessonId" element={<PremiumLearningExperience />} />
                  </Route>

                  {/* ─── Admin routes ─── */}
                  <Route element={<ProtectedRoute allowedRoles={['admin', 'super_admin']} />}>
                    <Route path="/admin" element={<AdminDashboard />}>
                      <Route index element={null} />
                      <Route path="courses" element={<AdminCourses />} />
                      <Route path="learning-paths" element={<AdminLearningPaths />} />
                      <Route path="courses/new" element={<AdminCourseEditor />} />
                      <Route path="courses/:courseId/edit" element={<AdminCourseEditor />} />
                      <Route path="users" element={<AdminUsers />} />
                      <Route path="payments" element={<AdminPayments />} />
                      <Route path="coupons" element={<AdminCoupons />} />
                      <Route path="community" element={<AdminCommunity />} />
                      <Route path="webinars" element={<AdminWebinars />} />
                      <Route path="webinars/new" element={<AdminWebinars />} />
                      <Route path="leads" element={<AdminLeads />} />
                      <Route path="analytics/courses" element={<AdminCourseAnalytics />} />
                      <Route path="analytics/funnels" element={<AdminFunnelAnalytics />} />
                      <Route path="funnels" element={<AdminFunnels />} />
                      <Route path="certificates" element={<AdminCertificates />} />
                      <Route path="emails" element={<AdminEmails />} />
                      <Route path="settings" element={<AdminSettings />} />
                      <Route path="blogs" element={<AdminBlogs />} />
                      <Route path="blogs/new" element={<AdminBlogEditor />} />
                      <Route path="blogs/:id/edit" element={<AdminBlogEditor />} />
                      <Route path="builder/:mode/:id?" element={<AdminContentBuilder />} />
                      <Route path="integrations/systeme" element={<AdminSystemeIntegration />} />
                    </Route>
                  </Route>

                  {/* ─── Site Builder ─── */}
                  <Route element={<ProtectedRoute allowedRoles={['admin', 'super_admin', 'marketing_admin', 'instructor']} />}>
                    <Route path="/admin/site-builder" element={<SiteBuilder />} />
                    <Route path="/admin/site-builder/:pageId" element={<SiteBuilder />} />
                  </Route>

                  {/* ─── Community ─── */}
                  <Route path="/community/events" element={<Navigate to="/community?tab=events" replace />} />
                  <Route path="/community/post/:postId" element={<CommunityApp />} />
                  <Route path="/community/*" element={<CommunityApp />} />

                  {/* ─── Webinars ─── */}
                  <Route path="/webinars/*" element={<WebinarSystem />} />

                  {/* ─── Auth routes ─── */}
                  <Route path="/login" element={<DynamicSitePage fallback={<Login />} pageType="login" />} />
                  <Route path="/register" element={<DynamicSitePage fallback={<Register />} pageType="register" />} />
                  <Route path="/forgot-password" element={<DynamicSitePage fallback={<ForgotPassword />} pageType="forgot_password" />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                </Routes>
              </Layout>
              <Toaster position="top-right" />
              {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
            </Router>
          </BrandingProvider>
        </SupabaseAuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
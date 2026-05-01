import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const path = location.pathname;
  
  // Public website routes that should show Header/Footer
  const publicRoutes = [
    '/',
    '/about',
    '/courses',
    '/community',
    '/webinars',
    '/contact',
    '/contact-us',
    '/drmegor',
    '/service',
    '/meet-us',
    '/blog',
    '/podcast',
    '/faq',
    '/share-your-story',
    '/privacy',
    '/terms',
    '/refund',
    '/team',
    '/careers',
    '/p/',
    '/login',
    '/register',
    '/forgot-password',
    '/certificate',
    '/verify-certificate',
    '/showcase/',
    '/courses/',
  ];
  
  // App routes that should show Header (but not Footer)
  const appRoutesWithHeader = [
    '/dashboard',
    '/my-courses',
    '/learn/',
    '/certificates/',
  ];
  
  // Check if current path is a public route
  const isPublicRoute = publicRoutes.some(route => {
    // Root route should only match exactly '/', not all paths
    if (route === '/') {
      return path === '/';
    }
    // Routes ending with / should match paths starting with them
    if (route.endsWith('/')) {
      return path === route || path.startsWith(route);
    }
    // Other routes should match exactly or with trailing slash
    return path === route || path === route + '/' || path.startsWith(route + '/');
  });
  
  // Check if current path is an app route that should show header
  const isAppRouteWithHeader = appRoutesWithHeader.some(route => {
    if (route.endsWith('/')) {
      return path.startsWith(route);
    }
    return path === route || path.startsWith(route + '/');
  });
  
  // Also check for hardcoded course pages
  const isCoursePage = path.startsWith('/courses/') && !path.includes('/learn/') && !path.includes('/preview/');
  
  // Site builder should never show global Header/Footer
  const isSiteBuilder = path.startsWith('/admin/site-builder');
  
  // Admin routes should not show the public header
  const isAdminRoute = path.startsWith('/admin') && !isSiteBuilder;
  
  // Webinar routes have their own navigation, but should still show global header
  const isWebinarRoute = path.startsWith('/webinars');
  
  // Show header on public routes or app routes (but not admin/site-builder)
  const showHeader = (isPublicRoute || isCoursePage || isAppRouteWithHeader || isWebinarRoute) && !isSiteBuilder && !isAdminRoute;
  // Show footer only on public routes (not app routes or webinars)
  const showFooter = (isPublicRoute || isCoursePage) && !isSiteBuilder && !isAdminRoute && !isWebinarRoute;

  return (
    <div className="min-h-screen flex flex-col">
      {showHeader && <Header />}
      <main className="flex-1">
        {children || <Outlet />}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};

export const DashboardLayout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const hideChrome = location.pathname.startsWith('/admin/site-builder');

  return (
    <div className="min-h-screen bg-gray-50">
      {!hideChrome && <Header />}
      <main className="pt-20">
        {children || <Outlet />}
      </main>
    </div>
  );
};

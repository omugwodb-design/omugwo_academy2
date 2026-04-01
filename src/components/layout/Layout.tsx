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
  
  // Also check for hardcoded course pages
  const isCoursePage = path.startsWith('/courses/') && !path.includes('/learn/') && !path.includes('/preview/');
  
  // Site builder should never show global Header/Footer
  const isSiteBuilder = path.startsWith('/admin/site-builder');
  
  // Show chrome only on public routes (not site builder, not protected app routes)
  const showChrome = (isPublicRoute || isCoursePage) && !isSiteBuilder;

  return (
    <div className="min-h-screen flex flex-col">
      {showChrome && <Header />}
      <main className="flex-1">
        {children || <Outlet />}
      </main>
      {showChrome && <Footer />}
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

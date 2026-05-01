import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * BackBreadcrumb — a single, history-aware "back" link.
 *
 * Behaviour:
 *  - If the user came from another page WITHIN this site, clicking returns
 *    them to that previous page via `navigate(-1)`. The label reflects
 *    where they will land (e.g. "Back to About").
 *  - If they landed directly (Google result, fresh tab, external link, or
 *    the breadcrumb itself is the first internal page), the link falls
 *    back to the supplied `fallbackHref` (defaults to "/").
 *
 * The previous pathname is captured by `ScrollToTop` in `App.tsx` and
 * stashed in `sessionStorage` under `__omugwo_prev_path`. Reading it
 * here means we never have to wire `state={{ from: location }}` into
 * every <Link /> in the app.
 */

export type BackBreadcrumbProps = {
  fallbackHref?: string;
  fallbackLabel?: string;
  className?: string;
};

const PREV_KEY = '__omugwo_prev_path';

const formatPath = (path: string) => {
  if (!path || path === '/' || path === '') return 'Home';
  const last = path.replace(/\/$/, '').split('/').filter(Boolean).pop() || 'previous page';
  return last
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

export const BackBreadcrumb: React.FC<BackBreadcrumbProps> = ({
  fallbackHref = '/',
  fallbackLabel,
  className = '',
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [prev, setPrev] = React.useState<string | null>(null);

  // Read the previous-page hint AFTER mount so SSR/hydration is stable.
  React.useEffect(() => {
    try {
      const stored = sessionStorage.getItem(PREV_KEY);
      if (stored && stored !== location.pathname) setPrev(stored);
    } catch {
      // sessionStorage unavailable — fallback applies.
    }
  }, [location.pathname]);

  const hasInAppHistory =
    !!prev &&
    typeof window !== 'undefined' &&
    window.history.length > 1;

  const label = hasInAppHistory
    ? `Back to ${formatPath(prev!)}`
    : fallbackLabel || 'Back to Home';

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (hasInAppHistory) {
      navigate(-1);
    } else {
      navigate(fallbackHref);
    }
  };

  return (
    <nav aria-label="Breadcrumb" className={`max-w-7xl mx-auto px-4 md:px-8 pt-6 ${className}`}>
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {label}
      </button>
    </nav>
  );
};

export default BackBreadcrumb;

import React from 'react';
import { useParams } from 'react-router-dom';
import { ContentBuilder, BuilderProvider } from '../../core/content-builder';
import type { BuilderMode, ContentType } from '../../core/content-builder';

interface ContentBuilderPageParams extends Record<string, string | undefined> {
  mode?: string;
  id?: string;
}

export const AdminContentBuilder: React.FC = () => {
  const { mode = 'website', id } = useParams<ContentBuilderPageParams>();

  // Map route param to valid mode
  const validMode: BuilderMode = ['website', 'course', 'blog', 'landing', 'email', 'funnel'].includes(mode) 
    ? (mode as BuilderMode) 
    : 'website';

  // Map mode to content type
  const modeToContentType: Record<BuilderMode, ContentType> = {
    website: 'page',
    course: 'lesson',
    blog: 'post',
    landing: 'page',
    email: 'email',
    funnel: 'funnel_step',
  };

  return (
    <div className="h-screen flex flex-col">
      <BuilderProvider 
        initialMode={validMode}
        initialContentType={modeToContentType[validMode]}
      >
        <ContentBuilder 
          mode={validMode}
          contentType={modeToContentType[validMode]}
          contentId={id}
        />
      </BuilderProvider>
    </div>
  );
};

export default AdminContentBuilder;

import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ContentBuilder, BuilderProvider } from '../../core/content-builder';

export const AdminBlogEditor: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEditing = !!id;

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      {/* Header with back button */}
      <div className="flex items-center gap-4 px-6 py-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <Button
          variant="outline"
          onClick={() => navigate('/admin/blogs')}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blogs
        </Button>
        <div>
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
            {isEditing ? 'Edit Blog Post' : 'New Blog Post'}
          </h1>
        </div>
      </div>

      {/* Unified Content Builder */}
      <div className="flex-1 overflow-hidden">
        <BuilderProvider 
          initialMode="blog"
          initialContentType="post"
        >
          <ContentBuilder 
            mode="blog"
            contentType="post"
            contentId={id}
          />
        </BuilderProvider>
      </div>
    </div>
  );
};

export default AdminBlogEditor;

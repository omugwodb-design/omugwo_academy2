import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export function usePostMediaUpload() {
  const { user } = useAuthStore();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadImages = useCallback(async (
    files: File[],
    postId: string
  ): Promise<string[]> => {
    if (!user) {
      toast.error('Please login to upload images');
      return [];
    }

    setIsUploading(true);
    setUploadProgress(0);
    const uploadedUrls: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Validate file
        if (!file.type.startsWith('image/')) {
          toast.error(`${file.name} is not an image`);
          continue;
        }
        
        if (file.size > 5 * 1024 * 1024) {
          toast.error(`${file.name} is too large (max 5MB)`);
          continue;
        }

        // Generate unique filename
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `posts/${postId}/${fileName}`;

        // Upload to Supabase Storage
        const { error: uploadError } = await supabase.storage
          .from('post-media')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) {
          console.error('Upload error:', uploadError);
          toast.error(`Failed to upload ${file.name}`);
          continue;
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('post-media')
          .getPublicUrl(filePath);

        uploadedUrls.push(publicUrl);
        
        // Update progress
        setUploadProgress(((i + 1) / files.length) * 100);
      }

      return uploadedUrls;
    } catch (err) {
      console.error('Error uploading images:', err);
      toast.error('Failed to upload images');
      return [];
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  }, [user]);

  const deleteImage = useCallback(async (url: string) => {
    try {
      // Extract path from URL
      const path = url.split('/post-media/')[1];
      if (!path) return;

      await supabase.storage.from('post-media').remove([path]);
    } catch (err) {
      console.error('Error deleting image:', err);
    }
  }, []);

  return {
    uploadImages,
    deleteImage,
    isUploading,
    uploadProgress,
  };
}

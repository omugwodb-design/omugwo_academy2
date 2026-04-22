import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ImageUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  className?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  label,
  className = '',
}) => {
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    try {
      setIsUploading(true);
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `blog-content/${fileName}`;

      const { data, error } = await supabase.storage
        .from('content-media')
        .upload(filePath, file);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('content-media')
        .getPublicUrl(filePath);

      onChange(publicUrl);
      toast.success('Image uploaded successfully');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image. Ensure the "content-media" bucket exists and is public.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-tight">
          {label}
        </label>
      )}
      
      <div className="relative group">
        {value ? (
          <div className="relative aspect-video rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
            <img src={value} alt="Uploaded" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <label className="p-2 bg-white/20 hover:bg-white/40 rounded-full cursor-pointer backdrop-blur-md transition-colors">
                <Upload className="w-4 h-4 text-white" />
                <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
              </label>
              <button 
                onClick={handleClear}
                className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center aspect-video rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-800 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 cursor-pointer transition-all group/upload">
            {isUploading ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="w-6 h-6 text-primary-600 animate-spin" />
                <span className="text-[10px] font-bold text-primary-600 uppercase tracking-widest">Uploading...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg group-hover/upload:bg-primary-100 dark:group-hover/upload:bg-primary-900/30 transition-colors">
                  <Upload className="w-4 h-4 text-gray-400 group-hover/upload:text-primary-600" />
                </div>
                <span className="text-[10px] font-bold text-gray-400 group-hover/upload:text-primary-600 uppercase tracking-widest">Upload Image</span>
              </div>
            )}
            <input type="file" className="hidden" onChange={handleUpload} accept="image/*" disabled={isUploading} />
          </label>
        )}
      </div>
      
      {/* URL Input Fallback */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <ImageIcon className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste image URL..."
            className="w-full pl-9 pr-3 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-xs"
          />
        </div>
      </div>
    </div>
  );
};

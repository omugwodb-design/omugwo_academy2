import React from 'react';
import { useBuilder } from '../store/builderStore';
import { 
  LayoutTemplate, 
  Eye, 
  EyeOff, 
  Save, 
  Undo, 
  Redo, 
  Settings,
  Smartphone,
  Tablet,
  Monitor,
  ChevronLeft,
  Plus,
  Globe
} from 'lucide-react';

export const Toolbar: React.FC = () => {
  const {
    title,
    setTitle,
    isSaving,
    hasUnsavedChanges,
    saveContent,
    isPreviewMode,
    setPreviewMode,
    showBlockMenu,
    toggleBlockMenu,
    showTemplates,
    toggleTemplates,
    canUndo,
    canRedo,
    undo,
    redo,
    settings,
    updateSettings,
    publishContent,
    showPostSettings,
    togglePostSettings,
    status,
  } = useBuilder();

  return (
    <div className="flex items-center justify-between px-6 py-2.5 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/50 sticky top-0 z-50">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleBlockMenu}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${
              showBlockMenu 
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <Plus className={`w-4 h-4 transition-transform duration-300 ${showBlockMenu ? 'rotate-45' : ''}`} />
            <span>Add Block</span>
          </button>
        </div>

        <div className="h-6 w-px bg-gray-200 dark:bg-gray-800" />

        <div className="flex flex-col">
          <input
            type="text"
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.currentTarget.value)}
            placeholder="Untitled Document"
            className="font-bold text-gray-900 dark:text-white bg-transparent border-none focus:outline-none focus:ring-0 min-w-[250px] text-base p-0"
          />
          <div className="flex items-center gap-2">
            {hasUnsavedChanges ? (
              <span className="flex items-center gap-1 text-[10px] font-medium text-amber-500 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                Unsaved Changes
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-500 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                Changes Saved
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Center Section - View Controls */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 bg-gray-100/50 dark:bg-gray-800/50 p-1 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
        {(['desktop', 'tablet', 'mobile'] as const).map((device) => (
          <button
            key={device}
            onClick={() => updateSettings({ previewDevice: device })}
            className={`p-2 rounded-lg transition-all duration-200 ${
              settings.previewDevice === device 
                ? 'bg-white dark:bg-gray-700 shadow-md text-primary-600 scale-105' 
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
            title={`${device.charAt(0).toUpperCase() + device.slice(1)} View`}
          >
            {device === 'desktop' && <Monitor className="w-4 h-4" />}
            {device === 'tablet' && <Tablet className="w-4 h-4" />}
            {device === 'mobile' && <Smartphone className="w-4 h-4" />}
          </button>
        ))}
        <div className="h-4 w-px bg-gray-300 dark:bg-gray-700 mx-1" />
        <div className="flex items-center gap-2 px-2">
          <span className="text-[11px] font-mono text-gray-500 w-10">100%</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* History */}
        <div className="flex items-center gap-1 bg-gray-100/50 dark:bg-gray-800/50 p-1 rounded-lg">
          <button
            onClick={undo}
            disabled={!canUndo}
            className={`p-1.5 rounded-md transition-colors ${
              canUndo 
                ? 'hover:bg-white dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-sm' 
                : 'text-gray-300 dark:text-gray-600 cursor-not-allowed opacity-50'
            }`}
          >
            <Undo className="w-4 h-4" />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            className={`p-1.5 rounded-md transition-colors ${
              canRedo 
                ? 'hover:bg-white dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-sm' 
                : 'text-gray-300 dark:text-gray-600 cursor-not-allowed opacity-50'
            }`}
          >
            <Redo className="w-4 h-4" />
          </button>
        </div>

        <div className="h-6 w-px bg-gray-200 dark:bg-gray-800" />

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTemplates}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              showTemplates 
                ? 'bg-primary-50 text-primary-600 border border-primary-200 dark:bg-primary-900/20 dark:border-primary-800' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent'
            }`}
          >
            <LayoutTemplate className="w-4 h-4" />
            Templates
          </button>

          <button
            onClick={() => setPreviewMode(!isPreviewMode)}
            className={`p-2.5 rounded-lg transition-all ${
              isPreviewMode 
                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
            title="Preview Mode"
          >
            {isPreviewMode ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>

          <button
            onClick={togglePostSettings}
            className={`p-2.5 rounded-lg transition-all ${
              showPostSettings 
                ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
            title="Post Settings"
          >
            <Settings className="w-5 h-5" />
          </button>

          <button
            onClick={saveContent}
            disabled={isSaving || (!hasUnsavedChanges && status !== 'published')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              isSaving || (!hasUnsavedChanges && status !== 'published')
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed grayscale shadow-none'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:border-gray-700'
            }`}
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-primary-600/30 border-t-primary-600 rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Draft
          </button>

          <button
            onClick={publishContent}
            disabled={isSaving}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg transition-all duration-300 ${
              isSaving
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed grayscale shadow-none'
                : 'bg-gradient-to-r from-primary-600 to-indigo-600 text-white hover:scale-105 hover:shadow-primary-500/40 active:scale-95'
            }`}
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Globe className="w-4 h-4" />
            )}
            {status === 'published' ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;

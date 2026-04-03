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
  ChevronLeft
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
  } = useBuilder();

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleBlockMenu}
          className={`p-2 rounded-lg transition-colors ${
            showBlockMenu 
              ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          title="Toggle Block Menu"
        >
          <LayoutTemplate className="w-5 h-5" />
        </button>

        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

        <input
          type="text"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.currentTarget.value)}
          placeholder="Untitled"
          className="font-semibold text-gray-900 dark:text-white bg-transparent border-none focus:outline-none focus:ring-0 min-w-[200px] text-lg"
        />

        {hasUnsavedChanges && (
          <span className="text-xs text-amber-500">Unsaved changes</span>
        )}
      </div>

      {/* Center Section - Device Preview */}
      <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
        {(['desktop', 'tablet', 'mobile'] as const).map((device) => (
          <button
            key={device}
            onClick={() => updateSettings({ previewDevice: device })}
            className={`p-2 rounded-md transition-all ${
              settings.previewDevice === device 
                ? 'bg-white dark:bg-gray-700 shadow-sm text-primary-600' 
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
            title={`${device.charAt(0).toUpperCase() + device.slice(1)} Preview`}
          >
            {device === 'desktop' && <Monitor className="w-4 h-4" />}
            {device === 'tablet' && <Tablet className="w-4 h-4" />}
            {device === 'mobile' && <Smartphone className="w-4 h-4" />}
          </button>
        ))}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Undo/Redo */}
        <div className="flex items-center gap-1">
          <button
            onClick={undo}
            disabled={!canUndo}
            className={`p-2 rounded-lg transition-colors ${
              canUndo 
                ? 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300' 
                : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
            }`}
            title="Undo"
          >
            <Undo className="w-5 h-5" />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            className={`p-2 rounded-lg transition-colors ${
              canRedo 
                ? 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300' 
                : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
            }`}
            title="Redo"
          >
            <Redo className="w-5 h-5" />
          </button>
        </div>

        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />

        {/* Templates */}
        <button
          onClick={toggleTemplates}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            showTemplates 
              ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          Templates
        </button>

        {/* Preview Toggle */}
        <button
          onClick={() => setPreviewMode(!isPreviewMode)}
          className={`p-2 rounded-lg transition-colors ${
            isPreviewMode 
              ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30' 
              : 'hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          title={isPreviewMode ? 'Exit Preview' : 'Preview'}
        >
          {isPreviewMode ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>

        {/* Save Button */}
        <button
          onClick={saveContent}
          disabled={isSaving || !hasUnsavedChanges}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            isSaving || !hasUnsavedChanges
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-primary-600 text-white hover:bg-primary-700'
          }`}
        >
          <Save className="w-4 h-4" />
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
};

export default Toolbar;

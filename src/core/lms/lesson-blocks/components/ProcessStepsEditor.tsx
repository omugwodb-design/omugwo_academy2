import React, { useState } from 'react';
import { Plus, Trash2, GripVertical, ChevronUp, ChevronDown, Hash } from 'lucide-react';
import { cn } from '../../../../lib/utils';

interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface ProcessStepsEditorProps {
  value: ProcessStep[];
  onChange: (value: ProcessStep[]) => void;
}

export const ProcessStepsEditor: React.FC<ProcessStepsEditorProps> = ({
  value = [],
  onChange,
}) => {
  const [items, setItems] = useState<ProcessStep[]>(value);

  const addItem = () => {
    const newItem: ProcessStep = {
      id: `step-${Date.now()}`,
      title: 'New Step',
      description: 'Step description goes here...',
      icon: `${items.length + 1}`,
    };
    const newItems = [...items, newItem];
    setItems(newItems);
    onChange(newItems);
  };

  const updateItem = (id: string, field: keyof ProcessStep, newValue: string) => {
    const newItems = items.map(item =>
      item.id === id ? { ...item, [field]: newValue } : item
    );
    setItems(newItems);
    onChange(newItems);
  };

  const removeItem = (id: string) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    onChange(newItems);
  };

  const moveItem = (id: string, direction: 'up' | 'down') => {
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return;

    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= items.length) return;

    const newItems = [...items];
    [newItems[index], newItems[newIndex]] = [newItems[newIndex], newItems[index]];
    setItems(newItems);
    onChange(newItems);
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          key={item.id}
          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Hash className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Step {index + 1}
            </span>
            <div className="flex-1" />
            <div className="flex items-center gap-1">
              <button
                onClick={() => moveItem(item.id, 'up')}
                disabled={index === 0}
                className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                onClick={() => moveItem(item.id, 'down')}
                disabled={index === items.length - 1}
                className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                onClick={() => removeItem(item.id)}
                className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Icon
              </label>
              <input
                type="text"
                value={item.icon}
                onChange={(e) => updateItem(item.id, 'icon', e.target.value)}
                placeholder="1"
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none text-center"
              />
            </div>
            <div className="col-span-10">
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Title
              </label>
              <input
                type="text"
                value={item.title}
                onChange={(e) => updateItem(item.id, 'title', e.target.value)}
                placeholder="Step title"
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={item.description}
              onChange={(e) => updateItem(item.id, 'description', e.target.value)}
              placeholder="Step description"
              rows={2}
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none resize-none"
            />
          </div>
        </div>
      ))}

      <button
        onClick={addItem}
        className="w-full py-2 px-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-600 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" />
        Add Step
      </button>
    </div>
  );
};

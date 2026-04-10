import { useState, useCallback } from 'react';

export interface PromptOptions {
  title: string;
  description?: string;
  placeholder?: string;
  defaultValue?: string;
  confirmText?: string;
  cancelText?: string;
}

export function usePrompt() {
  const [state, setState] = useState<{
    open: boolean;
    options: PromptOptions;
    resolver: ((value: string | null) => void) | null;
    inputValue: string;
  }>({
    open: false,
    options: { title: '' },
    resolver: null,
    inputValue: '',
  });

  const prompt = useCallback((options: PromptOptions): Promise<string | null> => {
    return new Promise((resolve) => {
      setState({
        open: true,
        options: options,
        resolver: resolve,
        inputValue: options.defaultValue || '',
      });
    });
  }, []);

  const handleConfirm = useCallback(() => {
    state.resolver?.(state.inputValue);
    setState((prev) => ({ ...prev, open: false, resolver: null }));
  }, [state.resolver, state.inputValue]);

  const handleCancel = useCallback(() => {
    state.resolver?.(null);
    setState((prev) => ({ ...prev, open: false, resolver: null }));
  }, [state.resolver]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setState((prev) => ({ ...prev, inputValue: e.target.value }));
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleConfirm();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  }, [handleConfirm, handleCancel]);

  return {
    prompt,
    PromptDialog: state.open ? (
      <div className="fixed inset-0 z-[10000]">
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={handleCancel}
        />
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-800 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{state.options.title}</h3>
              {state.options.description ? (
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{state.options.description}</p>
              ) : null}

              <input
                type="text"
                value={state.inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder={state.options.placeholder}
                className="mt-4 w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                autoFocus
              />

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  onClick={handleCancel}
                >
                  {state.options.cancelText || 'Cancel'}
                </button>
                <button
                  className="px-4 py-2 text-sm font-medium bg-brand-600 text-white hover:bg-brand-700 rounded-lg transition-colors"
                  onClick={handleConfirm}
                >
                  {state.options.confirmText || 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : null,
  };
}

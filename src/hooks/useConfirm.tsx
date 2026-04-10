import { useState, useCallback } from 'react';

export interface ConfirmOptions {
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
}

export function useConfirm() {
  const [state, setState] = useState<{
    open: boolean;
    options: ConfirmOptions;
    resolver: ((value: boolean) => void) | null;
  }>({
    open: false,
    options: { title: '' },
    resolver: null,
  });

  const confirm = useCallback((options: ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      setState({
        open: true,
        options,
        resolver: resolve,
      });
    });
  }, []);

  const handleConfirm = useCallback(() => {
    state.resolver?.(true);
    setState((prev) => ({ ...prev, open: false, resolver: null }));
  }, [state.resolver]);

  const handleCancel = useCallback(() => {
    state.resolver?.(false);
    setState((prev) => ({ ...prev, open: false, resolver: null }));
  }, [state.resolver]);

  return {
    confirm,
    ConfirmDialog: state.open ? (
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
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{state.options.description}</p>
              ) : null}

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  onClick={handleCancel}
                >
                  {state.options.cancelText || 'Cancel'}
                </button>
                <button
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    state.options.danger
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-brand-600 text-white hover:bg-brand-700'
                  }`}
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

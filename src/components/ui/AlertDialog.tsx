import React, { useState, useCallback, createContext, useContext } from 'react';

interface AlertOptions {
  title: string;
  description?: string;
  buttonText?: string;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

interface AlertContextType {
  alert: (options: AlertOptions) => Promise<void>;
  AlertDialog: React.ReactNode;
}

const AlertContext = createContext<AlertContextType | null>(null);

export function useAlertDialog() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlertDialog must be used within AlertDialogProvider');
  }
  return context;
}

export function AlertDialogProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{
    open: boolean;
    options: AlertOptions;
    resolver: (() => void) | null;
  }>({
    open: false,
    options: { title: '' },
    resolver: null,
  });

  const alert = useCallback((options: AlertOptions): Promise<void> => {
    return new Promise((resolve) => {
      setState({
        open: true,
        options,
        resolver: resolve,
      });
    });
  }, []);

  const handleClose = useCallback(() => {
    state.resolver?.();
    setState((prev) => ({ ...prev, open: false, resolver: null }));
  }, [state.resolver]);

  const variantStyles = {
    default: 'bg-brand-600 hover:bg-brand-700',
    success: 'bg-green-600 hover:bg-green-700',
    warning: 'bg-yellow-600 hover:bg-yellow-700',
    error: 'bg-red-600 hover:bg-red-700',
  };

  const AlertDialog = state.open ? (
    <div className="fixed inset-0 z-[10000]">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-800 animate-in fade-in zoom-in-95 duration-200">
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{state.options.title}</h3>
            {state.options.description ? (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{state.options.description}</p>
            ) : null}

            <div className="mt-6 flex items-center justify-end">
              <button
                className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors ${variantStyles[state.options.variant || 'default']}`}
                onClick={handleClose}
              >
                {state.options.buttonText || 'OK'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <AlertContext.Provider value={{ alert, AlertDialog }}>
      {children}
      {AlertDialog}
    </AlertContext.Provider>
  );
}

import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  isFirestorePermissionError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      isFirestorePermissionError: false,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let isFirestorePermissionError = false;
    try {
      const parsed = JSON.parse(error.message) as { operationType?: string };
      if (parsed && typeof parsed.operationType === 'string') {
        isFirestorePermissionError = true;
      }
    } catch {
      // Not a structured FirestoreErrorInfo JSON error
    }
    return { hasError: true, isFirestorePermissionError };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application error caught by ErrorBoundary:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-[#0B0B0B] px-4 py-12 text-neutral-900 dark:text-white">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] shadow-sm p-6 sm:p-8 text-center space-y-5">
            <div className="w-12 h-12 mx-auto rounded-xl bg-red-50 dark:bg-[#E53935]/15 border border-red-200/80 dark:border-[#E53935]/30 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-[#E53935]" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                {this.state.isFirestorePermissionError
                  ? 'অনুমতি বা সংযোগ সমস্যা / Access Issue'
                  : 'কিছু একটা সমস্যা হয়েছে / Something went wrong'}
              </h1>
              <p className="text-sm text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
                {this.state.isFirestorePermissionError
                  ? 'ডেটাবেস অ্যাক্সেসে সাময়িক সমস্যা দেখা দিয়েছে। অনুগ্রহ করে পেজটি রিলোড করে আবার চেষ্টা করুন।'
                  : 'অ্যাপ্লিকেশনটি রেন্ডার করতে অপ্রত্যাশিত সমস্যা হয়েছে। অনুগ্রহ করে পেজটি রিলোড করুন।'}
              </p>
            </div>

            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>রিলোড করুন / Reload</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

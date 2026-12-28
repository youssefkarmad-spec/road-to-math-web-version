import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected error',
    };
  }

  componentDidCatch(error: Error): void {
    // Keep lightweight console log for diagnostics without crashing the UI
    console.error('[RoadToMath ErrorBoundary]', error);
  }

  private handleReload = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-dvh items-center justify-center bg-[var(--rtm-bg)] p-4">
          <div className="rtm-card w-full max-w-sm p-6 text-center shadow-lg">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--rtm-coral-soft)] text-[var(--rtm-coral)]">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h1 className="font-display text-lg font-extrabold text-[var(--rtm-ink)]">
              حدث خطأ غير متوقع
            </h1>
            <p className="mt-1.5 text-xs font-semibold text-[var(--rtm-ink-secondary)]">
              Something went wrong. Your progress is safely saved.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="rtm-btn-3d mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--rtm-primary)] px-5 py-3 text-sm font-extrabold text-[var(--rtm-on-primary)] cursor-pointer"
              style={{ boxShadow: '0 4px 0 var(--rtm-primary-shadow)' }}
            >
              <RefreshCw className="h-4 w-4" />
              <span>إعادة التحميل / Reload</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

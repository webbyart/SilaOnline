import * as React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let errorMessage = 'เกิดข้อผิดพลาดที่ไม่คาดคิด';
      
      try {
        // Try to parse if it's our Firestore JSON error
        const parsed = JSON.parse(this.state.error?.message || '');
        if (parsed.error) {
          errorMessage = `Firestore Error: ${parsed.error}`;
        }
      } catch (e) {
        // Not a JSON error
        if (this.state.error?.message) {
          errorMessage = this.state.error.message;
        }
      }

      return (
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl bg-white p-12 text-center shadow-sm border border-stone-100">
          <div className="rounded-full bg-red-50 p-4 text-red-500">
            <AlertCircle size={48} />
          </div>
          <h2 className="mt-6 text-2xl font-bold text-stone-900">ขออภัย เกิดข้อผิดพลาด</h2>
          <p className="mt-2 text-stone-500 max-w-md mx-auto">
            {errorMessage}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-8 flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-700 transition-all"
          >
            <RefreshCw size={18} />
            โหลดหน้าใหม่
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

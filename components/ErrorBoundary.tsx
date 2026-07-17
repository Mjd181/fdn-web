"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode };
type State = { hasError: boolean; error?: Error };

export class ErrorBoundary extends Component<Props, State> {
 constructor(props: Props) {
 super(props);
 this.state = { hasError: false };
 }

 static getDerivedStateFromError(error: Error): State {
 return { hasError: true, error };
 }

 componentDidCatch(error: Error, info: ErrorInfo) {
 console.error("[ErrorBoundary]", error, info.componentStack);
 }

 render() {
 if (this.state.hasError) {
 return this.props.fallback ?? (
 <div className="flex min-h-[50vh] flex-col items-center justify-center px-6 text-center">
 <h2 className="text-xl font-bold text-foreground">Something went wrong</h2>
 <p className="mt-2 max-w-md text-sm text-muted">
 An unexpected error occurred. Please refresh the page or try again later.
 </p>
 <button
 type="button"
 onClick={() => this.setState({ hasError: false })}
 className="mt-6 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground"
 >
 Try again
 </button>
 </div>
 );
 }
 return this.props.children;
 }
}

export default ErrorBoundary;

"use client";

import { Component, type ReactNode } from "react";

type AvatarErrorBoundaryProps = { children: ReactNode; onError: () => void };

export class AvatarErrorBoundary extends Component<AvatarErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

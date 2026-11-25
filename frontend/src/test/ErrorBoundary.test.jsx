import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ErrorBoundary from '../components/common/ErrorBoundary';

function ProblematicChild({ shouldThrow }) {
  if (shouldThrow) {
    throw new Error('Simulated crash in component');
  }
  return <div>Healthy Component Content</div>;
}

describe('ErrorBoundary Component', () => {
  it('renders children normally when there is no runtime error', () => {
    render(
      <ErrorBoundary>
        <ProblematicChild shouldThrow={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Healthy Component Content')).toBeInTheDocument();
  });

  it('catches render errors and renders the user-friendly recovery UI', () => {
    // Suppress console.error from polluting test output for the deliberate error
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ProblematicChild shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Something went unexpectedly wrong/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();

    spy.mockRestore();
  });
});

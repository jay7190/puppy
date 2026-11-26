import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import PupJourney, { TeddySvg } from '../components/common/PupJourney';

describe('PupJourney Component', () => {
  beforeEach(() => {
    // Mock requestAnimationFrame & cancelAnimationFrame
    vi.stubGlobal('requestAnimationFrame', (cb) => setTimeout(cb, 16));
    vi.stubGlobal('cancelAnimationFrame', (id) => clearTimeout(id));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('renders TeddySvg with all facial expression parts', () => {
    const { container } = render(<TeddySvg pose="sit" facing="right" />);
    expect(container.querySelector('[data-p="eyes"]')).toBeTruthy();
    expect(container.querySelector('[data-p="blink"]')).toBeTruthy();
    expect(container.querySelector('[data-p="happy"]')).toBeTruthy();
    expect(container.querySelector('[data-p="tongue"]')).toBeTruthy();
    expect(container.querySelector('[data-p="mouth"]')).toBeTruthy();
    expect(container.querySelector('[data-p="tail"]')).toBeTruthy();
    expect(container.querySelector('[data-p="earL"]')).toBeTruthy();
    expect(container.querySelector('[data-p="earR"]')).toBeTruthy();
  });

  it('mounts PupJourney, marks documentElement with data-pup="live", and unmounts cleanly', () => {
    const { container, unmount } = render(
      <div>
        <div data-pup-stop="true" data-pose="peek" data-facing="right" />
        <div data-pup-stop="true" data-pose="sit" data-facing="right" />
        <PupJourney />
      </div>
    );

    expect(document.documentElement.dataset.pup).toBe('live');
    expect(container.querySelector('.pup-layer')).toBeTruthy();
    expect(container.querySelector('.pup-actor')).toBeTruthy();
    expect(container.querySelector('.pup-prints')).toBeTruthy();
    expect(container.querySelector('.pup-bubble')).toBeTruthy();

    unmount();
    expect(document.documentElement.dataset.pup).toBeUndefined();
  });
});

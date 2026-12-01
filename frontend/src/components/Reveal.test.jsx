import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import Reveal, { Lines } from './Reveal';

// A stand-in IntersectionObserver the test can trigger by hand
let observers = [];
class FakeObserver {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.disconnect = vi.fn();
    observers.push(this);
  }
  observe(node) {
    this.node = node;
  }
  enter() {
    this.callback([{ isIntersecting: true, target: this.node }]);
  }
}

describe('Reveal', () => {
  afterEach(() => {
    observers = [];
    vi.unstubAllGlobals();
  });

  it('stays hidden until it scrolls into view, then shows once', () => {
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    render(<Reveal data-testid='box'>Hello</Reveal>);
    const box = screen.getByTestId('box');

    expect(box).toHaveClass('reveal');
    expect(box).not.toHaveClass('is-visible');

    act(() => observers[0].enter());
    expect(box).toHaveClass('is-visible');
    expect(observers[0].disconnect).toHaveBeenCalled();
  });

  it('passes the delay to CSS and supports other variants and tags', () => {
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    render(
      <Reveal as='li' variant='lines' delay={240} data-testid='item'>
        <Lines lines={['Made to be', 'lived in']} />
      </Reveal>
    );
    const item = screen.getByTestId('item');

    expect(item.tagName).toBe('LI');
    expect(item).toHaveClass('reveal-lines');
    expect(item.style.getPropertyValue('--reveal-delay')).toBe('240ms');
    expect(item).toHaveTextContent('Made to belived in');
  });

  it('shows content straight away where IntersectionObserver is missing', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<Reveal data-testid='box'>Hello</Reveal>);
    expect(screen.getByTestId('box')).toHaveClass('is-visible');
  });
});

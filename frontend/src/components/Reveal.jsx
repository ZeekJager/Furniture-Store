import { useEffect, useRef, useState } from 'react';

// Adds `is-visible` once the element scrolls into view (once only).
const useInView = (options = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // Old browsers and tests: just show everything
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1, ...options }
    );
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, inView];
};

/**
 * Fades and slides its children in when they scroll into view.
 * variant: 'up' (default), 'lines' (for <Lines> headings) or 'zoom' (for a wrapped <img>).
 */
const Reveal = ({ as: Tag = 'div', variant = 'up', delay = 0, className = '', style, children, ...rest }) => {
  const [ref, inView] = useInView();
  const variantClass = { up: 'reveal', lines: 'reveal-lines', zoom: 'reveal-zoom' }[variant];
  return (
    <Tag
      ref={ref}
      className={`${variantClass} ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

// A heading split into lines that slide up one after another. Use inside <Reveal variant='lines'>.
export const Lines = ({ lines }) =>
  lines.map((line, index) => (
    <span key={line} className='line-mask'>
      <span style={{ '--line': index }}>{line}</span>
    </span>
  ));

export default Reveal;

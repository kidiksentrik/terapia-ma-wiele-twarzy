import React, { useEffect, useRef, useState } from 'react';

// Single shared native IntersectionObserver dispatching to React state callbacks
let sharedObserver = null;
const listenerMap = new WeakMap();

function getSharedObserver() {
  if (typeof window === 'undefined') return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = listenerMap.get(entry.target);
          if (!cb) continue;
          if (entry.isIntersecting) {
            cb(true);
          } else {
            cb(false);
          }
        }
      },
      { threshold: 0.01 }
    );
  }
  return sharedObserver;
}

function useRevealState() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const observer = getSharedObserver();
    if (!el || !observer) return;
    listenerMap.set(el, setVisible);
    observer.observe(el);
    return () => {
      listenerMap.delete(el);
      observer.unobserve(el);
    };
  }, []);

  return [ref, visible];
}

export function Reveal({ children, className = '', delay = 0 }) {
  const [ref, visible] = useRevealState();
  return (
    <div
      ref={ref}
      style={delay && visible ? { transitionDelay: `${delay}s` } : undefined}
      className={`reveal-item ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function ParallaxImage({
  src,
  alt,
  caption,
  badge,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) {
  const [ref, visible] = useRevealState();
  return (
    <div
      ref={ref}
      className={`reveal-image ${visible ? 'is-visible' : ''} group relative overflow-hidden rounded-[22px] border border-sky-200/15 bg-navy-900 shadow-lg ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        loading="lazy"
        decoding="async"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030816]/75 via-[#030816]/10 to-transparent" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[22px]" />

      {badge && (
        <div className="glass-pill absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-sky-100/95">
          {badge}
        </div>
      )}

      {caption && (
        <div className="glass-pill absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-auto rounded-2xl sm:rounded-full px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs leading-snug font-medium text-slate-100/95">
          {caption}
        </div>
      )}
    </div>
  );
}

export function AnimatedBar({ percent, delay = 0, accent = true }) {
  const [ref, visible] = useRevealState();
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
      <div
        ref={ref}
        style={{
          '--bar-scale': percent / 100,
          transitionDelay: delay && visible ? `${delay}s` : undefined,
        }}
        className={
          accent
            ? `bar-fill ${visible ? 'is-visible' : ''} h-full w-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300`
            : `bar-fill ${visible ? 'is-visible' : ''} h-full w-full rounded-full bg-slate-300/20`
        }
      />
    </div>
  );
}

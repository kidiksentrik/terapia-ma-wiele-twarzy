import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  // Zero scroll-listener overhead: observe a lightweight sentinel near top of page
  useEffect(() => {
    const sentinel = document.getElementById('top-button-sentinel');
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div
        id="top-button-sentinel"
        className="pointer-events-none absolute top-0 h-[420px] w-full"
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Wróć na górę strony"
        title="Wróć na górę"
        className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-sky-300/25 bg-[#07152F]/90 text-sky-100 shadow-[0_10px_26px_-10px_rgba(0,6,22,0.85),inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/50 hover:bg-[#0D2148] hover:text-white ${
          visible
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 translate-y-3'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}

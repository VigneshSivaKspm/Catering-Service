import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 750);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-11 h-11 rounded-[6px] bg-[#244B37] text-[#FFF9ED] border border-[#B89558] shadow-lg hover:bg-[#163628] transition-colors cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}

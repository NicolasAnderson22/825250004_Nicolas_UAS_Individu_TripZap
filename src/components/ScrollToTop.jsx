import React, { useEffect, useRef, useState } from 'react';

export default function ScrollToTop() {
  const [isShown, setIsShown] = useState(false);
  const pendingScroll = useRef(null);

  useEffect(() => {
    const syncVisibility = () => setIsShown(window.scrollY > 260);
    syncVisibility();
    window.addEventListener('scroll', syncVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', syncVisibility);
      if (pendingScroll.current) window.clearTimeout(pendingScroll.current);
    };
  }, []);

  const goToTop = () => {
    if (pendingScroll.current) window.clearTimeout(pendingScroll.current);
    pendingScroll.current = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      pendingScroll.current = null;
    }, 350);
  };

  return (
    <button
      type="button"
      className={`tripzap-floating-button tripzap-scroll-top ${isShown ? 'is-visible' : ''}`}
      onClick={goToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      tabIndex={isShown ? 0 : -1}
      aria-hidden={!isShown}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
      </svg>
    </button>
  );
}

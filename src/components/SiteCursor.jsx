import React, { useEffect, useRef } from 'react';

export default function SiteCursor() {
  const outerRingRef = useRef(null);
  const innerDotRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const outerRing = outerRingRef.current;
    const innerDot = innerDotRef.current;
    if (!outerRing || !innerDot) return undefined;

    let rafId = 0;
    let pointerX = -100;
    let pointerY = -100;

    const handlePointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const cursorTransform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        outerRing.style.transform = cursorTransform;
        innerDot.style.transform = cursorTransform;
        rafId = 0;
      });
      outerRing.classList.remove('is-hidden');
      innerDot.classList.remove('is-hidden');
    };

    const handlePointerOver = (event) => {
      const hoveredNode = event.target instanceof Element ? event.target : null;
      const interactiveTarget = hoveredNode?.closest('a, button, input, textarea, select, [role="button"], .swiper-button-next, .swiper-button-prev, .slick-arrow, .brand-item, .icons');
      outerRing.classList.toggle('is-hovering', Boolean(interactiveTarget));
      innerDot.classList.toggle('is-hovering', Boolean(interactiveTarget));
    };

    const handlePointerLeave = () => {
      outerRing.classList.add('is-hidden');
      innerDot.classList.add('is-hidden');
      outerRing.classList.remove('is-hovering');
      innerDot.classList.remove('is-hovering');
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.documentElement.addEventListener('pointerenter', handlePointerMove);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.documentElement.removeEventListener('pointerenter', handlePointerMove);
      window.removeEventListener('blur', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="tripzap-cursor-layer" aria-hidden="true">
      <span ref={outerRingRef} className="tripzap-cursor-ring is-hidden" />
      <span ref={innerDotRef} className="tripzap-cursor-dot is-hidden" />
    </div>
  );
}

import React, { useRef, useEffect, useState } from 'react';

function ScrollRevealImage({ imageUrl, containerHeight = 800, fixedMiddlePercent = 50 }) {
  const containerRef = useRef();
  const [offset, setOffset] = useState(0);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Progress from 0 to 1 over the scrollable container
    let progress = (windowHeight - rect.top) / (rect.height + windowHeight);
    progress = Math.min(Math.max(progress, 0), 1);

    setOffset(progress);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden w-full"
      style={{ height: `${containerHeight}px` }}
    >
      <img
  src={imageUrl}
  alt="Scroll Reveal"
  className="absolute left-1/2 transform -translate-x-1/2 transition-all duration-500 ease-out"
  style={{
    top: `${-(offset * 100) + fixedMiddlePercent}%`,
    width: 'auto',
    minWidth: '100%',
    height: 'auto',
    maxHeight: 'none',
  }}
/>

    </div>
  );
}

export default ScrollRevealImage;

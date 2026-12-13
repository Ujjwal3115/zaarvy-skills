'use client';

// VIOLATION: Reads window.innerWidth during initial render (causes hydration mismatch)
export function ResponsiveBanner() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return <div>{isMobile ? 'Mobile' : 'Desktop'}</div>;
}

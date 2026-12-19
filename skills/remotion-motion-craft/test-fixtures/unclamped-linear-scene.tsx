import { interpolate, useCurrentFrame } from 'remotion';

// VIOLATION: Hardcoded frame numbers (not derived from fps), unclamped linear interpolation
export const TitleCard = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const translateY = interpolate(frame, [0, 30], [60, 0]);

  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)` }}>
      <h1>Launch Video</h1>
    </div>
  );
};

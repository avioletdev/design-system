import { useState } from 'react';

export const ZOOM_LEVELS = {
  compact: 0.8, // 48px per hour
  normal: 1.5,  // 90px per hour
  large: 3,     // 180px per hour
  detail: 6,    // 360px per hour
  second: 20    // 1200px per hour
};

export type ZoomLevel = keyof typeof ZOOM_LEVELS;

/**
 * Hook to manage timeline zoom levels and handle wheel interactions.
 */
export const useTimelineZoom = (initialZoom: ZoomLevel = 'normal') => {
  const [zoom, setZoom] = useState<ZoomLevel>(initialZoom);
  const pixelsPerMinute = ZOOM_LEVELS[zoom];

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const levels = Object.keys(ZOOM_LEVELS) as ZoomLevel[];
      const currentIndex = levels.indexOf(zoom);
      
      if (e.deltaY < 0 && currentIndex < levels.length - 1) {
        setZoom(levels[currentIndex + 1]);
      } else if (e.deltaY > 0 && currentIndex > 0) {
        setZoom(levels[currentIndex - 1]);
      }
    }
  };

  return {
    zoom,
    setZoom,
    pixelsPerMinute,
    handleWheel,
    ZOOM_LEVELS
  };
};

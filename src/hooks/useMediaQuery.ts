import { useState, useEffect } from 'react';

/**
 * Custom hook to detect screen size via media query.
 * 
 * @param query The media query string to match (e.g., '(max-width: 768px)')
 * @returns boolean indicating if the media query matches
 */
export function useMediaQuery(query: string): boolean {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const media = window.matchMedia(query);
        if (media.matches !== matches) {
            setMatches(media.matches);
        }

        const listener = () => setMatches(media.matches);
        media.addEventListener('change', listener);
        
        return () => media.removeEventListener('change', listener);
    }, [query, matches]);

    return matches;
}

/**
 * Shorthand for mobile detection (matches mobile break point < 768px)
 */
export function useIsMobile() {
    return useMediaQuery('(max-width: 768px)');
}

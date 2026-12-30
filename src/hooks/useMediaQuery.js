import { useEffect, useState } from 'react';

const MEDIA_QUERY = {
  tablet: '(max-width: 1199px)',
  mobile: '(max-width: 743px)',
};

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const handleChange = (e) => setMatches(e.matches);

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
}

export const useIsMobile = () => useMediaQuery(MEDIA_QUERY.mobile);
export const useIsTablet = () => useMediaQuery(MEDIA_QUERY.tablet);

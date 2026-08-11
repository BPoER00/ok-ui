import { useState, useEffect } from 'react';

/**
 * Hook para detectar si una media query coincide
 * @param {string} query - Media query a evaluar
 * @returns {boolean} true si la media query coincide
 * 
 * @example
 * ```tsx
 * const isMobile = useMediaQuery('(max-width: 768px)');
 * const isDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
 * ```
 */
export const useMediaQuery = (query: string): boolean => {
  // Estado inicial
  const [matches, setMatches] = useState<boolean>(() => {
    // Verificar si estamos en el navegador
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    // Verificar si estamos en el navegador
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia(query);
    
    // Actualizar estado inicial si es diferente
    if (mediaQuery.matches !== matches) {
      setMatches(mediaQuery.matches);
    }

    // Handler para cambios
    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Escuchar cambios (usando addEventListener moderno)
    mediaQuery.addEventListener('change', handler);

    // Limpiar
    return () => {
      mediaQuery.removeEventListener('change', handler);
    };
  }, [query, matches]); // Re-ejecutar si cambia la query

  return matches;
};
import { useEffect, RefObject } from 'react';

/**
 * Hook para detectar clics fuera de un elemento
 * @param {RefObject<T>} ref - Referencia al elemento a monitorear
 * @param {Function} handler - Función a ejecutar cuando se hace clic fuera
 * 
 * @example
 * ```tsx
 * const ref = useRef<HTMLDivElement>(null);
 * useClickOutside(ref, () => {
 *   console.log('Clicked outside!');
 *   setIsOpen(false);
 * });
 * ```
 */
export const useClickOutside = <T extends HTMLElement = HTMLElement>(
  ref: RefObject<T | null>,
  handler: (event: MouseEvent | TouchEvent) => void
): void => {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      // Si el ref no existe o el clic fue dentro del elemento, ignorar
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }
      
      handler(event);
    };

    // Escuchar eventos de mouse y touch
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    // Limpiar event listeners
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]); // Re-ejecutar si cambia el ref o el handler
};
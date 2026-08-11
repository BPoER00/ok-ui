import { useId as useReactId } from 'react';

/**
 * Hook para generar IDs únicos consistentes en el cliente y servidor
 * @param {string} id - ID opcional proporcionado por el usuario
 * @returns {string} ID único
 * 
 * @example
 * ```tsx
 * const id = useId('button');
 * // Resultado: 'button-1-1234567890' o el ID proporcionado
 * ```
 */
export const useId = (id?: string): string => {
  const generatedId = useReactId();
  return id || generatedId;
};
import { Ref, MutableRefObject, RefCallback } from 'react';

type PossibleRef<T> = Ref<T> | undefined;

/**
 * Función para asignar múltiples refs a un solo elemento
 * Útil cuando necesitas combinar refs de diferentes hooks
 * 
 * @param refs - Array de refs a combinar
 * @returns Función que asigna todas las refs
 * 
 * @example
 * ```tsx
 * const ref = useRef<HTMLDivElement>(null);
 * const { ref: measureRef } = useMeasure();
 * 
 * // Combinar refs
 * const mergedRef = mergeRefs(ref, measureRef);
 * 
 * // Usar en el elemento
 * <div ref={mergedRef}>...</div>
 * ```
 */
export function mergeRefs<T>(
  ...refs: PossibleRef<T>[]
): RefCallback<T> {
  return (node: T | null) => {
    refs.forEach(ref => {
      if (!ref) return;

      if (typeof ref === 'function') {
        // Si es una función ref (callback ref)
        ref(node);
      } else {
        // Si es un objeto ref (MutableRefObject)
        (ref as MutableRefObject<T | null>).current = node;
      }
    });
  };
}

/**
 * Versión más específica de mergeRefs con tipado más estricto
 * 
 * @param refs - Array de refs a combinar
 * @returns Función que asigna todas las refs
 */
export function mergeRefsStrict<T>(
  ...refs: Array<Ref<T> | undefined>
): RefCallback<T> {
  return (node: T | null) => {
    refs.forEach(ref => {
      if (!ref) return;

      if (typeof ref === 'function') {
        ref(node);
      } else if (ref && 'current' in ref) {
        (ref as MutableRefObject<T | null>).current = node;
      }
    });
  };
}

/**
 * Convierte una ref a callback para facilitar su uso
 * 
 * @param ref - Ref a convertir
 * @returns Función callback ref
 * 
 * @example
 * ```tsx
 * const ref = useRef<HTMLDivElement>(null);
 * const callbackRef = toCallbackRef(ref);
 * 
 * // Equivalente a:
 * // (node) => { ref.current = node; }
 * ```
 */
export function toCallbackRef<T>(
  ref: Ref<T> | undefined
): RefCallback<T> {
  return (node: T | null) => {
    if (!ref) return;

    if (typeof ref === 'function') {
      ref(node);
    } else if (ref && 'current' in ref) {
      (ref as MutableRefObject<T | null>).current = node;
    }
  };
}

/**
 * Crea una función de callback ref que ejecuta un efecto secundario
 * 
 * @param callback - Función a ejecutar cuando se asigna la ref
 * @returns Función callback ref
 * 
 * @example
 * ```tsx
 * const [height, setHeight] = useState(0);
 * const ref = createCallbackRef((node) => {
 *   if (node) setHeight(node.offsetHeight);
 * });
 * ```
 */
export function createCallbackRef<T>(
  callback: (node: T | null) => void
): RefCallback<T> {
  return (node: T | null) => {
    callback(node);
  };
}

/**
 * Verifica si una ref es una función ref
 * 
 * @param ref - Ref a verificar
 * @returns true si es una función ref
 */
export function isFunctionRef<T>(
  ref: Ref<T> | undefined
): ref is RefCallback<T> {
  return typeof ref === 'function';
}

/**
 * Verifica si una ref es un objeto ref
 * 
 * @param ref - Ref a verificar
 * @returns true si es un objeto ref
 */
export function isObjectRef<T>(
  ref: Ref<T> | undefined
): ref is MutableRefObject<T> {
  return !!(ref && 'current' in ref);
}
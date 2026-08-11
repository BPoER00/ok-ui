import { clsx, type ClassValue } from 'clsx';

/**
 * Función para combinar clases CSS de manera condicional
 * Utiliza clsx internamente para manejar arrays, objetos y strings
 * 
 * @param inputs - Clases CSS a combinar
 * @returns String con las clases combinadas
 * 
 * @example
 * ```tsx
 * // Uso básico
 * cn('btn', 'btn-primary') // 'btn btn-primary'
 * 
 * // Con condiciones
 * cn('btn', { 'btn-primary': isPrimary, 'btn-large': isLarge }) 
 * // 'btn btn-primary' si isPrimary=true
 * 
 * // Con arrays
 * cn(['btn', isActive && 'btn-active']) 
 * // 'btn btn-active' si isActive=true
 * 
 * // Combinando todo
 * cn(
 *   'base-class',
 *   ['conditional-class', isActive && 'active'],
 *   { 'hover:bg-blue': isHoverable }
 * )
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Función para combinar clases con prefijo específico
 * Útil para componentes que necesitan namespacing
 * 
 * @param prefix - Prefijo para las clases
 * @param classes - Clases a combinar
 * @returns String con las clases con prefijo
 * 
 * @example
 * ```tsx
 * withPrefix('btn', 'primary', 'large') // 'btn-primary btn-large'
 * withPrefix('btn', { 'primary': true, 'large': false }) // 'btn-primary'
 * ```
 */
export function withPrefix(prefix: string, ...classes: any[]): string {
  const processedClasses = classes.map(cls => {
    if (typeof cls === 'string') {
      return `${prefix}-${cls}`;
    }
    if (typeof cls === 'object' && cls !== null) {
      const result: Record<string, boolean> = {};
      Object.entries(cls).forEach(([key, value]) => {
        result[`${prefix}-${key}`] = Boolean(value);
      });
      return result;
    }
    return cls;
  });
  
  return cn(...processedClasses);
}

/**
 * Función para combinar clases condicionalmente con nombres de clase predefinidos
 * 
 * @param baseClass - Clase base del componente
 * @param customClass - Clase personalizada adicional
 * @param conditions - Condiciones para clases adicionales
 * @returns String con las clases combinadas
 * 
 * @example
 * ```tsx
 * const className = combineClasses(
 *   'button',
 *   customClassName,
 *   {
 *     'button-primary': variant === 'primary',
 *     'button-disabled': disabled
 *   }
 * );
 * ```
 */
export function combineClasses(
  baseClass: string,
  customClass?: string,
  conditions?: Record<string, boolean>
): string {
  return cn(
    baseClass,
    customClass,
    conditions && conditions
  );
}
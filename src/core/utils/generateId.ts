// Contador global para IDs únicos
let idCounter = 0;

/**
 * Genera un ID único con un prefijo opcional
 * 
 * @param prefix - Prefijo para el ID (default: 'ui')
 * @returns String con el ID generado
 * 
 * @example
 * ```tsx
 * generateId() // 'ui-1-1734567890123'
 * generateId('button') // 'button-2-1734567890124'
 * generateId('modal') // 'modal-3-1734567890125'
 * ```
 */
export function generateId(prefix: string = 'ui'): string {
  idCounter += 1;
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${idCounter}-${timestamp}-${random}`;
}

/**
 * Reinicia el contador de IDs (útil para tests)
 * @private
 */
export function resetIdCounter(): void {
  idCounter = 0;
}

/**
 * Genera un ID corto sin timestamp
 * Útil para keys de arrays o elementos temporales
 * 
 * @param prefix - Prefijo para el ID (default: 'id')
 * @returns String con el ID corto
 * 
 * @example
 * ```tsx
 * shortId() // 'id-1'
 * shortId('item') // 'item-2'
 * ```
 */
export function shortId(prefix: string = 'id'): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

/**
 * Genera un ID basado en un hash del string proporcionado
 * Útil para IDs determinísticos
 * 
 * @param str - String para generar el hash
 * @param prefix - Prefijo para el ID (default: 'hash')
 * @returns String con el ID hasheado
 * 
 * @example
 * ```tsx
 * hashId('hello world') // 'hash-a5f3c8e9'
 * hashId('user-123', 'user') // 'user-b4d2f1a7'
 * ```
 */
export function hashId(str: string, prefix: string = 'hash'): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convertir a 32bit integer
  }
  return `${prefix}-${Math.abs(hash).toString(36)}`;
}

/**
 * Valida si un ID es válido (solo caracteres alfanuméricos y guiones)
 * 
 * @param id - ID a validar
 * @returns true si el ID es válido
 */
export function isValidId(id: string): boolean {
  return /^[a-zA-Z0-9-_]+$/.test(id);
}

/**
 * Sanitiza un string para usarlo como ID
 * 
 * @param str - String a sanitizar
 * @returns String sanitizado
 * 
 * @example
 * ```tsx
 * sanitizeId('My Component!') // 'my-component'
 * sanitizeId('Hello World 123') // 'hello-world-123'
 * ```
 */
export function sanitizeId(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
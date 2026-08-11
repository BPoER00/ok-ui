import type { ThemeTokens } from '../../types/theme';
import { defaultTokens } from '../tokens';
import { lightTheme } from './light';
import { darkTheme } from './dark';

/**
 * Tema por defecto (alias de lightTheme)
 */
export const defaultTheme: ThemeTokens = defaultTokens;

/**
 * Función para obtener el tema según el modo
 */
export function getThemeByMode(isDark: boolean): ThemeTokens {
  return isDark ? darkTheme : lightTheme;
}

// Re-exportar para fácil acceso
export { lightTheme } from './light';
export { darkTheme } from './dark';
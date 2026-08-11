import type { ThemeTokens, CustomColors } from '../types/theme';

/**
 * Colores por defecto - Paleta profesional
 */
const defaultColors = {
  // Colores primarios - Azul moderno
  primary: '#3b82f6',
  'primary-light': '#93c5fd',
  'primary-dark': '#1d4ed8',
  
  // Colores secundarios - Gris elegante
  secondary: '#64748b',
  'secondary-light': '#cbd5e1',
  'secondary-dark': '#475569',
  
  // Colores de fondo
  background: '#ffffff',
  surface: '#f8fafc',
  
  // Colores de texto
  text: '#0f172a',
  'text-secondary': '#64748b',
  'text-inverse': '#ffffff',
  
  // Colores de borde
  border: '#e2e8f0',
  'border-light': '#f1f5f9',
  
  // Estados
  success: '#22c55e',
  'success-light': '#86efac',
  'success-dark': '#16a34a',
  
  error: '#ef4444',
  'error-light': '#fca5a5',
  'error-dark': '#dc2626',
  
  warning: '#f59e0b',
  'warning-light': '#fcd34d',
  'warning-dark': '#d97706',
  
  info: '#3b82f6',
  'info-light': '#93c5fd',
  'info-dark': '#1d4ed8',
};

/**
 * Tokens por defecto
 */
export const defaultTokens: ThemeTokens = {
  colors: defaultColors,
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      md: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
    },
    fontWeight: {
      thin: '100',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
    },
  },
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  },
  transitions: {
    fast: '150ms ease',
    normal: '250ms ease',
    slow: '350ms ease',
    slower: '500ms ease',
  },
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modal: 1040,
    popover: 1050,
    tooltip: 1060,
    toast: 1070,
  },
};

/**
 * Función para fusionar colores personalizados
 */
export function mergeColors(customColors?: CustomColors): Record<string, string> {
  if (!customColors) return defaultColors;
  
  return {
    ...defaultColors,
    ...customColors,
  };
}

/**
 * Función para fusionar tokens completos
 */
export function mergeTokens(
  customTokens?: Partial<ThemeTokens>,
  customColors?: CustomColors
): ThemeTokens {
  const colors = mergeColors(customColors);
  
  if (!customTokens) {
    return {
      ...defaultTokens,
      colors,
    };
  }

  return {
    colors: { ...colors, ...(customTokens.colors || {}) },
    spacing: { ...defaultTokens.spacing, ...(customTokens.spacing || {}) },
    typography: {
      fontFamily: customTokens.typography?.fontFamily || defaultTokens.typography.fontFamily,
      fontSize: { ...defaultTokens.typography.fontSize, ...(customTokens.typography?.fontSize || {}) },
      fontWeight: { ...defaultTokens.typography.fontWeight, ...(customTokens.typography?.fontWeight || {}) },
    },
    borderRadius: { ...defaultTokens.borderRadius, ...(customTokens.borderRadius || {}) },
    shadows: { ...defaultTokens.shadows, ...(customTokens.shadows || {}) },
    transitions: { ...defaultTokens.transitions, ...(customTokens.transitions || {}) },
    zIndex: { ...defaultTokens.zIndex, ...(customTokens.zIndex || {}) },
  };
}
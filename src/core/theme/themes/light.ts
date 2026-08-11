// src/core/theme/themes/light.ts

import type { ThemeTokens } from '../../types/theme';
import { defaultTokens } from '../tokens';

export const lightTheme: ThemeTokens = {
  ...defaultTokens,
  colors: {
    ...defaultTokens.colors,
    // Colores claros para modo light
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    'text-secondary': '#64748b',
    'text-inverse': '#ffffff',
    border: '#e2e8f0',
    'border-light': '#f1f5f9',
    
    // Mantener colores base
    primary: '#3b82f6',
    'primary-light': '#93c5fd',
    'primary-dark': '#1d4ed8',
    
    secondary: '#64748b',
    'secondary-light': '#cbd5e1',
    'secondary-dark': '#475569',
    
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
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  },
};
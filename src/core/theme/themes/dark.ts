// src/core/theme/themes/dark.ts

import type { ThemeTokens } from '../../types/theme';
import { defaultTokens } from '../tokens';

export const darkTheme: ThemeTokens = {
  ...defaultTokens,
  colors: {
    ...defaultTokens.colors,
    // Colores oscuros para modo dark
    primary: '#60a5fa',
    'primary-light': '#93c5fd',
    'primary-dark': '#2563eb',
    
    secondary: '#94a3b8',
    'secondary-light': '#cbd5e1',
    'secondary-dark': '#64748b',
    
    background: '#0f172a',
    surface: '#1e293b',
    
    text: '#e2e8f0',
    'text-secondary': '#94a3b8',
    'text-inverse': '#0f172a',
    
    border: '#334155',
    'border-light': '#1e293b',
    
    success: '#4ade80',
    'success-light': '#86efac',
    'success-dark': '#22c55e',
    
    error: '#f87171',
    'error-light': '#fca5a5',
    'error-dark': '#ef4444',
    
    warning: '#fbbf24',
    'warning-light': '#fcd34d',
    'warning-dark': '#f59e0b',
    
    info: '#60a5fa',
    'info-light': '#93c5fd',
    'info-dark': '#3b82f6',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.3)',
  },
};
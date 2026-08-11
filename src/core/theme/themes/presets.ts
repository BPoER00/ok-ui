// src/core/theme/themes/presets.ts

import type { ThemeColors } from '../../types/theme';

/**
 * Estilos visuales únicos por tema
 */
export interface ThemeStyles {
  /** Radio de borde del botón */
  buttonRadius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Grosor del borde */
  borderWidth?: 'thin' | 'normal' | 'thick';
  /** Tipo de sombra */
  shadowStyle?: 'none' | 'soft' | 'medium' | 'hard' | 'glow';
  /** Estilo de fuente */
  fontWeight?: 'light' | 'normal' | 'semibold' | 'bold';
  /** Letter spacing */
  letterSpacing?: 'tight' | 'normal' | 'wide';
  /** Estilo de hover */
  hoverEffect?: 'lift' | 'glow' | 'scale' | 'slide' | 'none';
}

/**
 * Colores base para cada tema predefinido
 */
export interface ThemePreset {
  name: string;
  description: string;
  colors: Partial<ThemeColors>;
  styles: ThemeStyles;
}

/**
 * Tema Pastel - Suave, redondeado, acogedor
 */
export const pastelTheme: ThemePreset = {
  name: 'pastel',
  description: 'Colores suaves y relajantes',
  styles: {
    buttonRadius: 'xl',
    borderWidth: 'thin',
    shadowStyle: 'soft',
    fontWeight: 'normal',
    letterSpacing: 'normal',
    hoverEffect: 'lift',
  },
  colors: {
    primary: '#a78bfa',
    'primary-light': '#c4b5fd',
    'primary-dark': '#7c3aed',
    secondary: '#93c5fd',
    'secondary-light': '#bfdbfe',
    'secondary-dark': '#60a5fa',
    background: '#faf5ff',
    surface: '#f3e8ff',
    text: '#4c1d95',
    'text-secondary': '#7c3aed',
    'text-inverse': '#ffffff',
    border: '#e9d5ff',
    'border-light': '#f3e8ff',
    success: '#86efac',
    'success-light': '#bbf7d0',
    'success-dark': '#22c55e',
    error: '#fca5a5',
    'error-light': '#fecaca',
    'error-dark': '#ef4444',
    warning: '#fcd34d',
    'warning-light': '#fde68a',
    'warning-dark': '#f59e0b',
    info: '#93c5fd',
    'info-light': '#bfdbfe',
    'info-dark': '#3b82f6',
  },
};

/**
 * Tema Futurista - Neón, bordes rectos, efecto glow
 */
export const futuristaTheme: ThemePreset = {
  name: 'futurista',
  description: 'Colores neón y estilo cyberpunk',
  styles: {
    buttonRadius: 'none',
    borderWidth: 'thick',
    shadowStyle: 'glow',
    fontWeight: 'bold',
    letterSpacing: 'wide',
    hoverEffect: 'glow',
  },
  colors: {
    primary: '#06b6d4',
    'primary-light': '#22d3ee',
    'primary-dark': '#0891b2',
    secondary: '#8b5cf6',
    'secondary-light': '#a78bfa',
    'secondary-dark': '#7c3aed',
    background: '#0f172a',
    surface: '#1e293b',
    text: '#e2e8f0',
    'text-secondary': '#94a3b8',
    'text-inverse': '#0f172a',
    border: '#334155',
    'border-light': '#1e293b',
    success: '#10b981',
    'success-light': '#34d399',
    'success-dark': '#059669',
    error: '#ef4444',
    'error-light': '#f87171',
    'error-dark': '#dc2626',
    warning: '#f59e0b',
    'warning-light': '#fbbf24',
    'warning-dark': '#d97706',
    info: '#06b6d4',
    'info-light': '#22d3ee',
    'info-dark': '#0891b2',
  },
};

/**
 * Tema Minimal - Pequeño, limpio, sin decoraciones
 */
export const minimalTheme: ThemePreset = {
  name: 'minimal',
  description: 'Colores neutros y elegantes',
  styles: {
    buttonRadius: 'sm',
    borderWidth: 'thin',
    shadowStyle: 'none',
    fontWeight: 'normal',
    letterSpacing: 'tight',
    hoverEffect: 'none',
  },
  colors: {
    primary: '#1e293b',
    'primary-light': '#475569',
    'primary-dark': '#0f172a',
    secondary: '#64748b',
    'secondary-light': '#94a3b8',
    'secondary-dark': '#475569',
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    'text-secondary': '#64748b',
    'text-inverse': '#ffffff',
    border: '#e2e8f0',
    'border-light': '#f1f5f9',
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
};

/**
 * Tema Llamativo - Vibrante, con mucho impacto
 */
export const llamativoTheme: ThemePreset = {
  name: 'llamativo',
  description: 'Colores vibrantes y energéticos',
  styles: {
    buttonRadius: 'lg',
    borderWidth: 'thick',
    shadowStyle: 'hard',
    fontWeight: 'bold',
    letterSpacing: 'wide',
    hoverEffect: 'scale',
  },
  colors: {
    primary: '#ec4899',
    'primary-light': '#f472b6',
    'primary-dark': '#db2777',
    secondary: '#f43f5e',
    'secondary-light': '#fb7185',
    'secondary-dark': '#e11d48',
    background: '#fef2f2',
    surface: '#fce7f3',
    text: '#1f2937',
    'text-secondary': '#9d174d',
    'text-inverse': '#ffffff',
    border: '#fecdd3',
    'border-light': '#fce7f3',
    success: '#059669',
    'success-light': '#10b981',
    'success-dark': '#047857',
    error: '#dc2626',
    'error-light': '#ef4444',
    'error-dark': '#b91c1c',
    warning: '#d97706',
    'warning-light': '#f59e0b',
    'warning-dark': '#b45309',
    info: '#2563eb',
    'info-light': '#3b82f6',
    'info-dark': '#1d4ed8',
  },
};

/**
 * Tema Nature - Orgánico, redondeado, terroso
 */
export const natureTheme: ThemePreset = {
  name: 'nature',
  description: 'Colores inspirados en la naturaleza',
  styles: {
    buttonRadius: 'xl',
    borderWidth: 'normal',
    shadowStyle: 'soft',
    fontWeight: 'normal',
    letterSpacing: 'normal',
    hoverEffect: 'lift',
  },
  colors: {
    primary: '#059669',
    'primary-light': '#10b981',
    'primary-dark': '#047857',
    secondary: '#65a30d',
    'secondary-light': '#84cc16',
    'secondary-dark': '#4d7c0f',
    background: '#f0fdf4',
    surface: '#dcfce7',
    text: '#064e3b',
    'text-secondary': '#15803d',
    'text-inverse': '#ffffff',
    border: '#bbf7d0',
    'border-light': '#dcfce7',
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
};

/**
 * Tema Ocean - Fluido, redondeado, relajante
 */
export const oceanTheme: ThemePreset = {
  name: 'ocean',
  description: 'Colores del océano y el mar',
  styles: {
    buttonRadius: 'xl',
    borderWidth: 'thin',
    shadowStyle: 'soft',
    fontWeight: 'normal',
    letterSpacing: 'normal',
    hoverEffect: 'lift',
  },
  colors: {
    primary: '#0ea5e9',
    'primary-light': '#38bdf8',
    'primary-dark': '#0284c7',
    secondary: '#06b6d4',
    'secondary-light': '#22d3ee',
    'secondary-dark': '#0891b2',
    background: '#f0f9ff',
    surface: '#e0f2fe',
    text: '#0c4a6e',
    'text-secondary': '#0369a1',
    'text-inverse': '#ffffff',
    border: '#bae6fd',
    'border-light': '#e0f2fe',
    success: '#22c55e',
    'success-light': '#86efac',
    'success-dark': '#16a34a',
    error: '#ef4444',
    'error-light': '#fca5a5',
    'error-dark': '#dc2626',
    warning: '#f59e0b',
    'warning-light': '#fcd34d',
    'warning-dark': '#d97706',
    info: '#0ea5e9',
    'info-light': '#38bdf8',
    'info-dark': '#0284c7',
  },
};

/**
 * Tema Sunset - Cálido, acogedor, con bordes redondeados
 */
export const sunsetTheme: ThemePreset = {
  name: 'sunset',
  description: 'Colores del atardecer',
  styles: {
    buttonRadius: 'lg',
    borderWidth: 'normal',
    shadowStyle: 'soft',
    fontWeight: 'semibold',
    letterSpacing: 'normal',
    hoverEffect: 'glow',
  },
  colors: {
    primary: '#f97316',
    'primary-light': '#fb923c',
    'primary-dark': '#ea580c',
    secondary: '#f43f5e',
    'secondary-light': '#fb7185',
    'secondary-dark': '#e11d48',
    background: '#fff7ed',
    surface: '#ffedd5',
    text: '#431407',
    'text-secondary': '#9a3412',
    'text-inverse': '#ffffff',
    border: '#fed7aa',
    'border-light': '#ffedd5',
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
};

/**
 * Tema Corporate - Profesional, equilibrado, serio
 */
export const corporateTheme: ThemePreset = {
  name: 'corporate',
  description: 'Colores corporativos profesionales',
  styles: {
    buttonRadius: 'md',
    borderWidth: 'normal',
    shadowStyle: 'medium',
    fontWeight: 'semibold',
    letterSpacing: 'normal',
    hoverEffect: 'lift',
  },
  colors: {
    primary: '#1a56db',
    'primary-light': '#3b82f6',
    'primary-dark': '#1e40af',
    secondary: '#6b7280',
    'secondary-light': '#9ca3af',
    'secondary-dark': '#4b5563',
    background: '#ffffff',
    surface: '#f9fafb',
    text: '#111827',
    'text-secondary': '#6b7280',
    'text-inverse': '#ffffff',
    border: '#e5e7eb',
    'border-light': '#f3f4f6',
    success: '#059669',
    'success-light': '#10b981',
    'success-dark': '#047857',
    error: '#dc2626',
    'error-light': '#ef4444',
    'error-dark': '#b91c1c',
    warning: '#d97706',
    'warning-light': '#f59e0b',
    'warning-dark': '#b45309',
    info: '#2563eb',
    'info-light': '#3b82f6',
    'info-dark': '#1d4ed8',
  },
};

/**
 * Todos los temas predefinidos
 */
export const themePresets = {
  pastel: pastelTheme,
  futurista: futuristaTheme,
  minimal: minimalTheme,
  llamativo: llamativoTheme,
  nature: natureTheme,
  ocean: oceanTheme,
  sunset: sunsetTheme,
  corporate: corporateTheme,
} as const;

export type ThemePresetName = keyof typeof themePresets;

/**
 * Obtiene un tema predefinido por nombre
 */
export function getThemePreset(name: ThemePresetName): ThemePreset {
  return themePresets[name];
}

/**
 * Obtiene todos los nombres de temas predefinidos
 */
export function getThemePresetNames(): ThemePresetName[] {
  return Object.keys(themePresets) as ThemePresetName[];
}
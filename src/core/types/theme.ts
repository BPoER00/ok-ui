import type { ThemePresetName } from '../theme/themes/presets';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
  // Colores primarios
  primary: string;
  'primary-light': string;
  'primary-dark': string;
  
  // Colores secundarios
  secondary: string;
  'secondary-light': string;
  'secondary-dark': string;
  
  // Fondos
  background: string;
  surface: string;
  
  // Textos
  text: string;
  'text-secondary': string;
  'text-inverse': string;
  
  // Bordes
  border: string;
  'border-light': string;
  
  // Estados
  success: string;
  'success-light': string;
  'success-dark': string;
  
  error: string;
  'error-light': string;
  'error-dark': string;
  
  warning: string;
  'warning-light': string;
  'warning-dark': string;
  
  info: string;
  'info-light': string;
  'info-dark': string;
  
  // Para colores personalizados adicionales
  [key: string]: string;
}

export interface CustomColors {
  primary?: string;
  'primary-light'?: string;
  'primary-dark'?: string;
  secondary?: string;
  'secondary-light'?: string;
  'secondary-dark'?: string;
  background?: string;
  surface?: string;
  text?: string;
  'text-secondary'?: string;
  'text-inverse'?: string;
  border?: string;
  'border-light'?: string;
  success?: string;
  'success-light'?: string;
  'success-dark'?: string;
  error?: string;
  'error-light'?: string;
  'error-dark'?: string;
  warning?: string;
  'warning-light'?: string;
  'warning-dark'?: string;
  info?: string;
  'info-light'?: string;
  'info-dark'?: string;
  [key: string]: string | undefined;
}

export interface ThemeTokens {
  colors: ThemeColors;
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    [key: string]: string;
  };
  typography: {
    fontFamily: string;
    fontSize: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
      '4xl': string;
      [key: string]: string;
    };
    fontWeight: {
      thin: string;
      light: string;
      normal: string;
      medium: string;
      semibold: string;
      bold: string;
      extrabold: string;
      [key: string]: string;
    };
  };
  borderRadius: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    full: string;
    [key: string]: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    inner: string;
    [key: string]: string;
  };
  transitions: {
    fast: string;
    normal: string;
    slow: string;
    slower: string;
    [key: string]: string;
  };
  zIndex: {
    dropdown: number;
    sticky: number;
    fixed: number;
    modal: number;
    popover: number;
    tooltip: number;
    toast: number;
    [key: string]: number;
  };
}

export interface ThemeConfig {
  tokens: ThemeTokens;
  mode: ThemeMode;
  className?: string;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  initialMode?: ThemeMode;
  preset?: ThemePresetName;
  customColors?: CustomColors;
  customTokens?: Partial<ThemeTokens>;
}

export interface ThemeContextType {
  tokens: ThemeTokens;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  isDark: boolean;
  currentPreset?: ThemePresetName;
  setPreset: (preset: ThemePresetName) => void;
}
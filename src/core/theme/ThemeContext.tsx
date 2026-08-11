import { createContext, useContext } from 'react';
import type { ThemeTokens, ThemeMode, ThemeContextType } from '../types/theme';
import { defaultTokens } from './tokens';

export const defaultContextValue: ThemeContextType = {
  tokens: defaultTokens,
  mode: 'light',
  setMode: () => {},
  toggleTheme: () => {},
  isDark: false,
  currentPreset: undefined,
  setPreset: () => {},
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useThemeContext = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error(
      'useThemeContext must be used within a ThemeProvider'
    );
  }
  
  return context;
};

ThemeContext.displayName = 'ThemeContext';
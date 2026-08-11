// src/core/theme/ThemeProvider.tsx

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ThemeContext } from './ThemeContext';
import type { ThemeTokens, ThemeMode, ThemeProviderProps } from '../types/theme';
import type { ThemePresetName, ThemeStyles } from './themes/presets';
import { lightTheme } from './themes/light';
import { darkTheme } from './themes/dark';
import { mergeTokens } from './tokens';
import { themePresets, getThemePreset } from './themes/presets';

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialMode = 'light',
  preset,
  customColors,
  customTokens,
}) => {
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const [currentPreset, setCurrentPreset] = useState<ThemePresetName | undefined>(preset);

  const getPresetColors = useCallback(() => {
    if (currentPreset) {
      const presetTheme = getThemePreset(currentPreset);
      return presetTheme.colors;
    }
    return undefined;
  }, [currentPreset]);

  const getPresetStyles = useCallback((): ThemeStyles | undefined => {
    if (currentPreset) {
      const presetTheme = getThemePreset(currentPreset);
      return presetTheme.styles;
    }
    return undefined;
  }, [currentPreset]);

  const getThemeTokens = useCallback((): ThemeTokens => {
    let baseTheme: ThemeTokens;
    
    if (mode === 'dark') {
      baseTheme = darkTheme;
    } else if (mode === 'light') {
      baseTheme = lightTheme;
    } else {
      if (typeof window !== 'undefined') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        baseTheme = prefersDark ? darkTheme : lightTheme;
      } else {
        baseTheme = lightTheme;
      }
    }
    
    const presetColors = getPresetColors();
    const mergedColors = {
      ...(presetColors || {}),
      ...(customColors || {}),
    };
    
    return mergeTokens(customTokens, mergedColors);
  }, [mode, customTokens, customColors, getPresetColors]);

  const tokens = getThemeTokens();
  const presetStyles = getPresetStyles();

  useEffect(() => {
    const root = document.documentElement;
    
    const applyColors = (colors: Record<string, string>) => {
      Object.entries(colors).forEach(([key, value]) => {
        root.style.setProperty(`--ui-colors-${key}`, value);
      });
    };

    const applyTokens = (prefix: string, obj: Record<string, any>) => {
      Object.entries(obj).forEach(([key, value]) => {
        if (typeof value === 'object' && value !== null) {
          applyTokens(`${prefix}-${key}`, value);
        } else {
          const cssKey = `--${prefix}-${key}`.replace(/[^a-zA-Z0-9-]/g, '-');
          root.style.setProperty(cssKey, String(value));
        }
      });
    };

    const applyPresetStyles = (styles: ThemeStyles) => {
      // Radio de borde
      const radiusMap = {
        none: '0',
        sm: 'var(--ui-borderRadius-sm)',
        md: 'var(--ui-borderRadius-md)',
        lg: 'var(--ui-borderRadius-lg)',
        xl: 'var(--ui-borderRadius-xl)',
        full: 'var(--ui-borderRadius-full)',
      };
      const radius = radiusMap[styles.buttonRadius || 'md'];
      root.style.setProperty('--ui-button-radius', radius);

      // Grosor de borde
      const borderMap = {
        thin: '1px',
        normal: '2px',
        thick: '3px',
      };
      const borderWidth = borderMap[styles.borderWidth || 'normal'];
      root.style.setProperty('--ui-button-border-width', borderWidth);

      // Sombra
      const shadowMap = {
        none: 'none',
        soft: 'var(--ui-shadows-sm)',
        medium: 'var(--ui-shadows-md)',
        hard: 'var(--ui-shadows-lg)',
        glow: `0 0 20px color-mix(in srgb, var(--ui-colors-primary) 50%, transparent)`,
      };
      const shadow = shadowMap[styles.shadowStyle || 'medium'];
      root.style.setProperty('--ui-button-shadow', shadow);

      // Peso de fuente
      const weightMap = {
        light: '300',
        normal: '400',
        semibold: '600',
        bold: '700',
      };
      const weight = weightMap[styles.fontWeight || 'normal'];
      root.style.setProperty('--ui-button-font-weight', weight);

      // Letter spacing
      const spacingMap = {
        tight: '-0.025em',
        normal: '0',
        wide: '0.05em',
      };
      const spacing = spacingMap[styles.letterSpacing || 'normal'];
      root.style.setProperty('--ui-button-letter-spacing', spacing);

      // Efecto hover
      const hoverMap = {
        none: 'none',
        lift: 'translateY(-2px)',
        glow: 'none',
        scale: 'scale(1.05)',
        slide: 'translateX(4px)',
      };
      const hover = hoverMap[styles.hoverEffect || 'lift'];
      root.style.setProperty('--ui-button-hover-effect', hover);

      if (styles.hoverEffect === 'glow') {
        root.style.setProperty('--ui-button-hover-shadow', `0 0 30px color-mix(in srgb, var(--ui-colors-primary) 60%, transparent)`);
      } else {
        root.style.setProperty('--ui-button-hover-shadow', 'var(--ui-shadows-md)');
      }
    };

    applyColors(tokens.colors);
    applyTokens('ui', tokens as any);

    if (presetStyles) {
      applyPresetStyles(presetStyles);
    }

    root.classList.remove('light', 'dark', 'system');
    root.classList.add(mode === 'system' ? 'system' : mode);

    root.classList.remove(
      'theme-pastel', 
      'theme-futurista', 
      'theme-minimal', 
      'theme-llamativo', 
      'theme-nature', 
      'theme-ocean', 
      'theme-sunset',
      'theme-corporate'
    );
    if (currentPreset) {
      root.classList.add(`theme-${currentPreset}`);
    }

  }, [tokens, mode, currentPreset, presetStyles]);

  useEffect(() => {
    if (mode === 'system' && typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (event: MediaQueryListEvent) => {
        const newMode = event.matches ? 'dark' : 'light';
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(newMode);
        document.body.classList.remove('light', 'dark');
        document.body.classList.add(newMode);
      };
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode(prev => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'system';
      return 'light';
    });
  }, []);

  const setPreset = useCallback((newPreset: ThemePresetName) => {
    setCurrentPreset(newPreset);
  }, []);

  const isDark = useMemo(() => {
    if (mode === 'system' && typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return mode === 'dark';
  }, [mode]);

  const contextValue = useMemo(() => ({
    tokens,
    mode,
    setMode,
    toggleTheme,
    isDark,
    currentPreset,
    setPreset,
  }), [tokens, mode, toggleTheme, isDark, currentPreset, setPreset]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

ThemeProvider.displayName = 'ThemeProvider';
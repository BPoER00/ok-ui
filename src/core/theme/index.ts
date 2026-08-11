// Componentes y hooks del tema
export { ThemeProvider } from './ThemeProvider';
export { ThemeContext, useThemeContext, defaultContextValue } from './ThemeContext';

// Tokens y utilidades
export { defaultTokens, mergeTokens, mergeColors } from './tokens';

// Temas base (light/dark)
export { lightTheme } from './themes/light';
export { darkTheme } from './themes/dark';
export { defaultTheme, getThemeByMode } from './themes/default';

// Temas predefinidos (presets)
export {
  themePresets,
  getThemePreset,
  getThemePresetNames,
  pastelTheme,
  futuristaTheme,
  minimalTheme,
  llamativoTheme,
  natureTheme,
  oceanTheme,
  sunsetTheme,
} from './themes/presets';

// Tipos
export type { ThemePreset, ThemePresetName } from './themes/presets';
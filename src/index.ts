// Core - Theme
export {
  ThemeProvider,
  useThemeContext,
  ThemeContext,
  defaultContextValue,
  defaultTokens,
  mergeTokens,
  mergeColors,
  lightTheme,
  darkTheme,
  defaultTheme,
  getThemeByMode,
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
} from './core/theme';

export type { ThemePreset, ThemePresetName } from './core/theme';

// Hooks
export {
  useTheme,
  useId,
  useClickOutside,
  useMediaQuery,
} from './core/hooks';

// Utils
export {
  cn,
  withPrefix,
  combineClasses,
  generateId,
  shortId,
  hashId,
  isValidId,
  sanitizeId,
  mergeRefs,
  mergeRefsStrict,
  toCallbackRef,
  createCallbackRef,
} from './core/utils';

// Components - Foundation
export { Button } from './components/foundation/Button';
export type { ButtonProps } from './components/foundation/Button';
export { Modal } from './components/foundation/Modal';
export type { ModalProps } from './components/foundation/Modal';
export { Spinner } from './components/foundation/Spinner';
export type { SpinnerProps } from './components/foundation/Spinner';

// Tipos
export type {
  // Theme
  ThemeTokens,
  ThemeMode,
  ThemeColors,
  CustomColors,
  ThemeConfig,
  ThemeContextType,
  ThemeProviderProps,
  // Common
  Size,
  Variant,
  ButtonStyle,
  BaseComponentProps,
  DisabledProps,
  LoadingProps,
  IconProps,
  SizeProps,
  VariantProps,
  FullWidthProps,
  ButtonStyleProps,
  ControlledProps,
  Orientation,
  Position,
  Alignment,
  FieldState,
  FormEventHandlers,
  Option,
  OptionsProps,
  KeyboardProps,
  TooltipProps,
  FocusProps,
  DragProps,
  SkeletonProps,
  StyleSystemProps,
} from './core/types';
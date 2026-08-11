import type { CSSFramework, Variant, Size } from '../types';

export interface StyleConfig {
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  framework?: CSSFramework;
}

/**
 * Mapeo de variantes para cada framework
 */
const variantMap = {
  css: {
    primary: 'ui-primary',
    secondary: 'ui-secondary',
    success: 'ui-success',
    error: 'ui-error',
    warning: 'ui-warning',
    info: 'ui-info',
  },
  tailwind: {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-600 hover:bg-gray-700 text-white',
    success: 'bg-green-600 hover:bg-green-700 text-white',
    error: 'bg-red-600 hover:bg-red-700 text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    info: 'bg-blue-500 hover:bg-blue-600 text-white',
  },
  bootstrap: {
    primary: 'btn btn-primary',
    secondary: 'btn btn-secondary',
    success: 'btn btn-success',
    error: 'btn btn-danger',
    warning: 'btn btn-warning',
    info: 'btn btn-info',
  },
};

/**
 * Mapeo de tamaños para cada framework
 */
const sizeMap = {
  css: {
    xs: 'ui-xs',
    sm: 'ui-sm',
    md: 'ui-md',
    lg: 'ui-lg',
    xl: 'ui-xl',
  },
  tailwind: {
    xs: 'text-xs px-2 py-1',
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-5 py-2.5',
    xl: 'text-xl px-6 py-3',
  },
  bootstrap: {
    xs: 'btn-xs',
    sm: 'btn-sm',
    md: '',
    lg: 'btn-lg',
    xl: 'btn-lg',
  },
};

export function getFrameworkClasses(
  config: StyleConfig,
  baseClasses: string = ''
): string {
  const { variant, size, disabled, fullWidth, className, framework = 'css' } = config;

  let classes = baseClasses;

  // Para Bootstrap
  if (framework === 'bootstrap' && !classes.includes('btn')) {
    classes = 'btn';
  }

  // Aplicar variante
  if (variant && variantMap[framework]?.[variant]) {
    classes += ` ${variantMap[framework][variant]}`;
  }

  // Aplicar tamaño
  if (size && sizeMap[framework]?.[size]) {
    classes += ` ${sizeMap[framework][size]}`;
  }

  // Aplicar disabled
  if (disabled) {
    if (framework === 'tailwind') {
      classes += ' opacity-50 cursor-not-allowed';
    } else if (framework === 'bootstrap') {
      classes += ' disabled';
    } else {
      classes += ' ui-disabled';
    }
  }

  // Aplicar fullWidth
  if (fullWidth) {
    if (framework === 'tailwind') {
      classes += ' w-full';
    } else if (framework === 'bootstrap') {
      classes += ' w-100';
    } else {
      classes += ' ui-full-width';
    }
  }

  // Aplicar clase personalizada
  if (className) {
    classes += ` ${className}`;
  }

  return classes.trim();
}

export function getCSSStyles(
  config: StyleConfig,
  customStyles: React.CSSProperties = {}
): React.CSSProperties {
  const { variant, disabled, fullWidth } = config;

  const styles: React.CSSProperties = { ...customStyles };

  if (variant) {
    styles.backgroundColor = `var(--ui-colors-${variant})`;
    styles.color = 'var(--ui-colors-text-inverse, #ffffff)';
    styles.border = 'none';
  }

  if (disabled) {
    styles.opacity = 0.5;
    styles.cursor = 'not-allowed';
  }

  if (fullWidth) {
    styles.width = '100%';
  }

  return styles;
}

export function useStyleSystem(config: StyleConfig) {
  const framework = config.framework || 'css';
  
  const getClasses = (baseClasses: string = '') => {
    return getFrameworkClasses({ ...config, framework }, baseClasses);
  };

  const getStyles = (customStyles: React.CSSProperties = {}) => {
    if (framework !== 'css') return customStyles;
    return getCSSStyles(config, customStyles);
  };

  return {
    getClasses,
    getStyles,
    framework,
  };
}
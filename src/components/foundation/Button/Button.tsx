// src/components/foundation/Button/Button.tsx

import React from 'react';
import { useTheme } from '../../../core/hooks';
import type { ButtonProps } from './Button.types';
import './Button.css';

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  buttonStyle = 'solid',
  disabled = false,
  fullWidth = false,
  className = '',
  style = {},
  onClick,
  type = 'button',
  isLoading = false,
  leftIcon,
  rightIcon,
  elevated = false,
  pulsate = false,
  rounded = false,
  animatedBorder = false,
  ...props
}) => {
  const { framework } = useTheme();

  // Construir clases - orden importante
  const classes = [
    'ui-button',
    // Variante
    `ui-${variant}`,
    // Tamaño
    `ui-${size}`,
    // Estilo visual
    buttonStyle !== 'solid' && `ui-${buttonStyle}`,
    // Modificadores (todos independientes)
    elevated && 'ui-elevated',
    rounded && 'ui-rounded',
    pulsate && 'ui-pulsate',
    animatedBorder && 'ui-animated-border',
    // Estados
    disabled && 'ui-disabled',
    isLoading && 'ui-loading',
    fullWidth && 'ui-full-width',
    // Clase personalizada
    className,
  ].filter(Boolean).join(' ');

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || isLoading) return;
    onClick?.(e);
  };

  return (
    <button
      type={type}
      className={classes}
      style={style}
      disabled={disabled || isLoading}
      onClick={handleClick}
      data-variant={variant}
      data-size={size}
      data-style={buttonStyle}
      data-elevated={elevated}
      data-rounded={rounded}
      data-pulsate={pulsate}
      data-animated={animatedBorder}
      {...props}
    >
      {isLoading && <span className="ui-spinner" />}
      {leftIcon && !isLoading && <span className="ui-button-icon-left">{leftIcon}</span>}
      <span className="ui-button-content">{children}</span>
      {rightIcon && !isLoading && <span className="ui-button-icon-right">{rightIcon}</span>}
    </button>
  );
};

Button.displayName = 'Button';
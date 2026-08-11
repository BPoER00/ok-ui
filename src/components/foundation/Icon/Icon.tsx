import React from 'react';
import { IconProps } from './Icon.types';
import './Icon.css';

export const Icon: React.FC<IconProps> = ({
  children,
  size = 'md',
  color = 'current',
  variant = 'filled',
  className = '',
}) => {
  // Construimos las clases dinámicamente
  const classes = [
    'ui-icon',
    `ui-icon-${size}`,
    `ui-icon-${color}`,
    `ui-icon-${variant}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {children}
    </span>
  );
};

Icon.displayName = 'Icon';
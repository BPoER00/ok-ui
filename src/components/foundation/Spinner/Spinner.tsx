import React from 'react';
import { SpinnerProps } from './Spinner.types';
import './Spinner.css';

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = 'primary',
  speed = 0.6,
  thickness,
  className = '',
}) => {
  // Construimos las clases dinámicamente
  const classes = [
    'ui-spinner',
    `ui-spinner-${size}`,
    `ui-spinner-${color}`,
    className
  ].filter(Boolean).join(' ');

  // Estilos en línea para la velocidad y grosor personalizado
  const inlineStyles: React.CSSProperties = {
    '--ui-spinner-speed': `${speed}s`,
  } as React.CSSProperties;

  // Si se pasa un grosor específico, lo aplicamos
  if (thickness) {
    inlineStyles.borderWidth = `${thickness}px`;
  }

  return (
    <span 
      className={classes} 
      style={inlineStyles}
      role="status"
      aria-label="Cargando"
    />
  );
};

Spinner.displayName = 'Spinner';
import { ReactNode } from 'react';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type IconColor = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'error' 
  | 'warning' 
  | 'info' 
  | 'neutral'
  | 'current' // Hereda el color del texto padre
  | 'inherit'; // Hereda el color del elemento padre directo (para SVGs con fill="currentColor")

export interface IconProps {
  /** El componente SVG o elemento que se va a envolver */
  children: ReactNode;
  /** Tamaño del icono (basado en tus variables de spacing) */
  size?: IconSize;
  /** Color del icono (usa las variables de tu tema) */
  color?: IconColor;
  /** Clase CSS adicional para personalización */
  className?: string;
  /** Si el icono debe tener un estilo "outlined" (relleno transparente) o "filled" (relleno sólido) */
  variant?: 'outlined' | 'filled';
}
export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type SpinnerColor = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'error' 
  | 'warning' 
  | 'info' 
  | 'neutral'
  | 'current'; // 'current' hereda el color del texto padre

export interface SpinnerProps {
  /** Tamaño del spinner */
  size?: SpinnerSize;
  /** Color del spinner (usa las variables de tu tema) */
  color?: SpinnerColor;
  /** Velocidad de la animación en segundos (por defecto 0.6s) */
  speed?: number;
  /** Grosor del borde del spinner */
  thickness?: number;
  /** Clase CSS adicional para personalización */
  className?: string;
}
/**
 * Tamaños estándar para componentes
 */
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Variantes estándar para componentes
 */
export type Variant = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';

/**
 * Propiedades base para todos los componentes
 */
export interface BaseComponentProps {
  /** Clase CSS adicional */
  className?: string;
  /** Estilos inline adicionales */
  style?: React.CSSProperties;
  /** ID del elemento */
  id?: string;
  /** Data attribute para testing */
  'data-testid'?: string;
}

/**
 * Props para componentes que pueden ser deshabilitados
 */
export interface DisabledProps {
  /** Si el componente está deshabilitado */
  disabled?: boolean;
}

/**
 * Props para componentes que pueden mostrar estado de carga
 */
export interface LoadingProps {
  /** Si el componente está en estado de carga */
  isLoading?: boolean;
}

/**
 * Props para componentes que pueden tener íconos
 */
export interface IconProps {
  /** Ícono a la izquierda */
  leftIcon?: React.ReactNode;
  /** Ícono a la derecha */
  rightIcon?: React.ReactNode;
}

/**
 * Props para componentes con tamaño
 */
export interface SizeProps {
  /** Tamaño del componente */
  size?: Size;
}

/**
 * Props para componentes con variante
 */
export interface VariantProps {
  /** Variante del componente */
  variant?: Variant;
}

/**
 * Props para componentes que pueden ser full width
 */
export interface FullWidthProps {
  /** Si el componente ocupa todo el ancho */
  fullWidth?: boolean;
}

/**
 * Props para componentes que pueden ser controlados o no controlados
 */
export interface ControlledProps<T> {
  /** Valor controlado */
  value?: T;
  /** Valor por defecto (no controlado) */
  defaultValue?: T;
  /** Callback cuando cambia el valor */
  onChange?: (value: T) => void;
}

/**
 * Orientaciones posibles
 */
export type Orientation = 'horizontal' | 'vertical';

/**
 * Posiciones posibles
 */
export type Position = 'top' | 'right' | 'bottom' | 'left';

/**
 * Alineaciones posibles
 */
export type Alignment = 'start' | 'center' | 'end';

/**
 * Estado de un campo de formulario
 */
export interface FieldState {
  /** Valor del campo */
  value: any;
  /** Si el campo ha sido tocado */
  touched: boolean;
  /** Si el campo tiene error */
  error?: string;
  /** Si el campo está en estado de carga */
  isLoading?: boolean;
}

/**
 * Callback para eventos de formulario
 */
export interface FormEventHandlers {
  /** Callback cuando el formulario es válido */
  onValid?: () => void;
  /** Callback cuando el formulario es inválido */
  onInvalid?: (errors: Record<string, string>) => void;
  /** Callback cuando cambia cualquier campo */
  onChange?: (values: Record<string, any>) => void;
  /** Callback cuando se envía el formulario */
  onSubmit?: (values: Record<string, any>) => void | Promise<void>;
}

/**
 * Opciones para selectores
 */
export interface Option {
  /** Valor de la opción */
  value: string | number;
  /** Etiqueta a mostrar */
  label: string;
  /** Si la opción está deshabilitada */
  disabled?: boolean;
  /** Ícono para la opción */
  icon?: React.ReactNode;
}

/**
 * Props para componentes con opciones
 */
export interface OptionsProps {
  /** Opciones disponibles */
  options: Option[];
  /** Si se permiten múltiples selecciones */
  multiple?: boolean;
  /** Placeholder cuando no hay selección */
  placeholder?: string;
}

/**
 * Props para componentes que manejan eventos de teclado
 */
export interface KeyboardProps {
  /** Callback para tecla Enter */
  onEnter?: () => void;
  /** Callback para tecla Escape */
  onEscape?: () => void;
  /** Callback para teclas de flecha */
  onArrow?: (direction: 'up' | 'down' | 'left' | 'right') => void;
}

/**
 * Props para componentes que pueden tener tooltip
 */
export interface TooltipProps {
  /** Texto del tooltip */
  tooltip?: string;
  /** Posición del tooltip */
  tooltipPosition?: Position;
}

/**
 * Props para componentes con foco
 */
export interface FocusProps {
  /** Si el componente debe auto-focusearte */
  autoFocus?: boolean;
  /** Callback cuando recibe foco */
  onFocus?: (event: React.FocusEvent) => void;
  /** Callback cuando pierde foco */
  onBlur?: (event: React.FocusEvent) => void;
}

/**
 * Props para componentes que pueden ser arrastrados
 */
export interface DragProps {
  /** Si el componente es arrastrable */
  draggable?: boolean;
  /** Callback cuando se inicia el arrastre */
  onDragStart?: (event: React.DragEvent) => void;
  /** Callback cuando se suelta */
  onDragEnd?: (event: React.DragEvent) => void;
}

/**
 * Props para componentes que pueden ser "skeleton" (carga)
 */
export interface SkeletonProps {
  /** Si muestra el estado de carga */
  loading?: boolean;
  /** Número de líneas de skeleton */
  lines?: number;
  /** Si muestra el skeleton como circular */
  circle?: boolean;
}
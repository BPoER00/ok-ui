import type { 
  BaseComponentProps, 
  VariantProps, 
  SizeProps, 
  DisabledProps,
  LoadingProps,
  IconProps,
  FullWidthProps,
  ButtonStyleProps,
} from '../../../core/types';

export interface ButtonProps
  extends BaseComponentProps,
    VariantProps,
    SizeProps,
    DisabledProps,
    LoadingProps,
    IconProps,
    FullWidthProps,
    ButtonStyleProps {
  /** Tipo de botón */
  type?: 'button' | 'submit' | 'reset';
  /** Función al hacer clic */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Contenido del botón */
  children: React.ReactNode;
}
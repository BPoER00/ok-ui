import { ReactNode } from 'react';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  /** Controla si el modal está abierto o cerrado */
  isOpen: boolean;
  /** Función que se ejecuta cuando se solicita cerrar el modal */
  onClose: () => void;
  /** Título opcional del modal */
  title?: ReactNode;
  /** Contenido principal del modal */
  children: ReactNode;
  /** Pie de página opcional (botones, etc.) */
  footer?: ReactNode;
  /** Tamaño del modal */
  size?: ModalSize;
  /** Si se debe cerrar al hacer clic en el fondo oscuro (overlay) */
  closeOnOverlayClick?: boolean;
  /** Si se debe cerrar al presionar la tecla ESC */
  closeOnEsc?: boolean;
}
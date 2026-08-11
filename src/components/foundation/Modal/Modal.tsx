import React, { useEffect, useRef } from 'react';
import { ModalProps } from './Modal.types';
import './Modal.css';

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEsc = true,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Manejo de tecla ESC y bloqueo de scroll
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (closeOnEsc && event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, closeOnEsc]);

  // Si no está abierto, no renderizamos nada (para evitar problemas con animaciones)
  if (!isOpen) return null;

  return (
    <div 
      className={`ui-modal-overlay ${isOpen ? 'open' : ''}`}
      onClick={(e) => {
        if (closeOnOverlayClick && e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        ref={modalRef}
        className={`ui-modal ui-modal-${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Header */}
        {(title || true) && (
          <div className="ui-modal-header">
            {title && <h2 id="modal-title" className="ui-modal-title">{title}</h2>}
            <button 
              className="ui-modal-close" 
              onClick={onClose}
              aria-label="Cerrar modal"
            >
              ✕
            </button>
          </div>
        )}

        {/* Body */}
        <div className="ui-modal-body">
          {children}
        </div>

        {/* Footer (Opcional) */}
        {footer && (
          <div className="ui-modal-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
import React from 'react';
import { AlertTriangle, X, Trash2 } from 'lucide-react';

export default function EliminarUnidadModal({ isOpen, onClose, unidad, onConfirmar }) {
  if (!isOpen || !unidad) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container modal-sm">
        <div className="modal-header">
          <div className="modal-header-text">
            <h3>Dar de Baja Unidad</h3>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X size={20} />
          </button>
        </div>

        <div className="delete-modal-body">
          <div className="delete-icon-wrap">
            <AlertTriangle size={36} className="text-danger" />
          </div>
          <h4>¿Confirmar baja de la unidad militar?</h4>
          <p>
            Esta acción desactivará la unidad <strong>{unidad.nombre}</strong> ({unidad.codigo}) con sede en {unidad.cuartel_base}.
          </p>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn-modal-cancel">
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirmar(unidad.id);
              onClose();
            }}
            className="btn-modal-danger"
          >
            <Trash2 size={16} />
            <span>Confirmar Baja</span>
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { AlertTriangle, X, Trash2 } from 'lucide-react';

export default function EliminarGuardiaModal({ isOpen, onClose, guardia, onConfirmar }) {
  if (!isOpen || !guardia) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container modal-sm">
        <div className="modal-header">
          <div className="modal-header-text">
            <h3>Cancelar Turno de Guardia</h3>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X size={20} />
          </button>
        </div>

        <div className="delete-modal-body">
          <div className="delete-icon-wrap">
            <AlertTriangle size={36} className="text-danger" />
          </div>
          <h4>¿Remover el servicio asignado?</h4>
          <p>
            Se removerá el turno <strong>{guardia.turno}</strong> en <strong>{guardia.puesto}</strong> del efectivo {guardia.efectivo}.
          </p>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn-modal-cancel">
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirmar(guardia.id);
              onClose();
            }}
            className="btn-modal-danger"
          >
            <Trash2 size={16} />
            <span>Confirmar Cancelación</span>
          </button>
        </div>
      </div>
    </div>
  );
}

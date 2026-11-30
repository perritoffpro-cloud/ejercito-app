import React from 'react';
import { AlertTriangle, X, Trash2 } from 'lucide-react';

export default function EliminarArmamentoModal({ isOpen, onClose, arma, onConfirmar }) {
  if (!isOpen || !arma) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container modal-small">
        <div className="modal-header">
          <div className="modal-header-icon delete">
            <AlertTriangle size={24} />
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body text-center">
          <h3>¿Dar de baja armamento militar?</h3>
          <p>
            Esta acción dará de baja definitiva del polvorín al arma{' '}
            <strong>{arma.modelo}</strong> (Serie: {arma.numero_serie}).
          </p>
        </div>

        <div className="modal-footer justify-center">
          <button onClick={onClose} className="btn-modal-cancel">
            Cancelar
          </button>
          <button onClick={() => onConfirmar(arma.id)} className="btn-modal-delete">
            <Trash2 size={16} />
            <span>Confirmar Baja</span>
          </button>
        </div>
      </div>
    </div>
  );
}

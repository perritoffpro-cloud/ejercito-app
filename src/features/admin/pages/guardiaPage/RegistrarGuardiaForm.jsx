import React, { useState } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

export default function RegistrarGuardiaForm({ isOpen, onClose, onGuardar }) {
  const [formData, setFormData] = useState({
    efectivo: '',
    puesto: 'Prevención Principal',
    fecha_servicio: new Date().toISOString().split('T')[0],
    turno: '08:00 - 12:00',
    estado: 'Programado',
  });

  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.efectivo.trim()) {
      setError('El nombre del soldado de servicio es obligatorio');
      return;
    }
    onGuardar(formData);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <div className="modal-header-text">
            <h3>Asignar Servicio de Guardia</h3>
            <p>Programación de puesto táctico y turno de seguridad de cuartel</p>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X size={20} />
          </button>
        </div>

        {error && (
          <div className="modal-alert-error">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Efectivo Militar de Servicio *</label>
            <input
              type="text"
              name="efectivo"
              placeholder="ej: Cabo E.P. Diego Salazar Cruz"
              value={formData.efectivo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Puesto Táctico Asignado</label>
              <select name="puesto" value={formData.puesto} onChange={handleChange}>
                <option value="Prevención Principal">Prevención Principal</option>
                <option value="Garita Torreón Norte">Garita Torreón Norte</option>
                <option value="Garita Torreón Sur">Garita Torreón Sur</option>
                <option value="Polvorín Central">Polvorín Central</option>
                <option value="Patrulla Perimétrica">Patrulla Perimétrica</option>
                <option value="Armería de Batallón">Armería de Batallón</option>
              </select>
            </div>
            <div className="form-group">
              <label>Turno de Guardia</label>
              <select name="turno" value={formData.turno} onChange={handleChange}>
                <option value="00:00 - 04:00">00:00 - 04:00 (Madrugada)</option>
                <option value="04:00 - 08:00">04:00 - 08:00 (Diana)</option>
                <option value="08:00 - 12:00">08:00 - 12:00 (Mañana)</option>
                <option value="12:00 - 16:00">12:00 - 16:00 (Tarde)</option>
                <option value="16:00 - 20:00">16:00 - 20:00 (Tarde/Noche)</option>
                <option value="20:00 - 24:00">20:00 - 24:00 (Noche)</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Fecha del Servicio</label>
              <input
                type="date"
                name="fecha_servicio"
                value={formData.fecha_servicio}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Estado del Servicio</label>
              <select name="estado" value={formData.estado} onChange={handleChange}>
                <option value="Programado">Programado</option>
                <option value="Cumplido con Relevo">Cumplido con Relevo</option>
                <option value="Falta con Sanción">Falta con Sanción</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-modal-cancel">
              Cancelar
            </button>
            <button type="submit" className="btn-modal-submit">
              <Save size={16} />
              <span>Confirmar Guardia</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

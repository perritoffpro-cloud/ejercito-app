import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

export default function EditarGuardiaForm({ isOpen, onClose, guardia, onActualizar }) {
  const [formData, setFormData] = useState({
    efectivo: '',
    puesto: 'Prevención Principal',
    fecha_servicio: '',
    turno: '00:00 - 04:00',
    estado: 'Programado',
  });

  const [error, setError] = useState(null);

  useEffect(() => {
    if (guardia) {
      setFormData({
        efectivo: guardia.efectivo || '',
        puesto: guardia.puesto || 'Prevención Principal',
        fecha_servicio: guardia.fecha_servicio || '',
        turno: guardia.turno || '00:00 - 04:00',
        estado: guardia.estado || 'Programado',
      });
    }
  }, [guardia]);

  if (!isOpen || !guardia) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onActualizar(guardia.id, formData);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <div className="modal-header-text">
            <h3>Actualizar Turno de Guardia</h3>
            <p>Servicio: {guardia.puesto}</p>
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
            <label>Efectivo Militar</label>
            <input
              type="text"
              name="efectivo"
              value={formData.efectivo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Puesto Táctico</label>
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
              <label>Turno Horario</label>
              <select name="turno" value={formData.turno} onChange={handleChange}>
                <option value="00:00 - 04:00">00:00 - 04:00 (1er Turno)</option>
                <option value="04:00 - 08:00">04:00 - 08:00 (2do Turno)</option>
                <option value="08:00 - 12:00">08:00 - 12:00 (3er Turno)</option>
                <option value="12:00 - 16:00">12:00 - 16:00 (4to Turno)</option>
                <option value="16:00 - 20:00">16:00 - 20:00 (5to Turno)</option>
                <option value="20:00 - 24:00">20:00 - 24:00 (6to Turno)</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Fecha de Servicio</label>
              <input
                type="date"
                name="fecha_servicio"
                value={formData.fecha_servicio}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Estado</label>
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
              <span>Guardar Cambios</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

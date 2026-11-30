import React, { useState } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

export default function RegistrarArmamentoForm({ isOpen, onClose, onGuardar }) {
  const [formData, setFormData] = useState({
    numero_serie: '',
    tipo: 'Fusil de Asalto',
    modelo: 'FN FAL 50-00',
    calibre: '7.62 x 51 mm NATO',
    estado_operativo: 'Operativo en Armería',
    ubicacion_almacen: 'Armería Central de Batallón',
  });

  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.numero_serie.trim()) {
      setError('El número de serie es obligatorio');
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
            <h3>Alta de Armamento en Parque</h3>
            <p>Ingreso de nuevo material de guerra y fusil reglamentario</p>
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
          <div className="form-grid-2">
            <div className="form-group">
              <label>Número de Serie Oficial *</label>
              <input
                type="text"
                name="numero_serie"
                placeholder="ej: FAL-762-09941"
                value={formData.numero_serie}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Tipo de Armamento</label>
              <select name="tipo" value={formData.tipo} onChange={handleChange}>
                <option value="Fusil de Asalto">Fusil de Asalto</option>
                <option value="Pistola">Pistola</option>
                <option value="Ametralladora">Ametralladora</option>
                <option value="Subfusil">Subfusil</option>
                <option value="Francotirador">Francotirador</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Modelo del Fabricante</label>
              <input
                type="text"
                name="modelo"
                placeholder="ej: FN SCAR-L Standard"
                value={formData.modelo}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Calibre de Munición</label>
              <input
                type="text"
                name="calibre"
                placeholder="ej: 7.62 x 51 mm NATO"
                value={formData.calibre}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Estado Operativo</label>
              <select name="estado_operativo" value={formData.estado_operativo} onChange={handleChange}>
                <option value="Operativo en Armería">Operativo en Armería</option>
                <option value="Asignado en Servicio">Asignado en Servicio</option>
                <option value="En Mantenimiento">En Mantenimiento</option>
                <option value="Inoperativo">Inoperativo</option>
              </select>
            </div>
            <div className="form-group">
              <label>Ubicación / Polvorín</label>
              <input
                type="text"
                name="ubicacion_almacen"
                value={formData.ubicacion_almacen}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-modal-cancel">
              Cancelar
            </button>
            <button type="submit" className="btn-modal-submit">
              <Save size={16} />
              <span>Guardar Armamento</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

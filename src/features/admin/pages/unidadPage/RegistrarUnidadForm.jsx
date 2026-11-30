import React, { useState } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

export default function RegistrarUnidadForm({ isOpen, onClose, onGuardar }) {
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    tipo: 'Brigada',
    region_militar: 'II División (Centro)',
    cuartel_base: '',
  });

  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim()) {
      setError('El nombre de la unidad es obligatorio');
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
            <h3>Registrar Unidad Militar</h3>
            <p>Alta de nueva brigada, batallón o regimiento operativo</p>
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
              <label>Código Táctico *</label>
              <input
                type="text"
                name="codigo"
                placeholder="ej: BRIG-31"
                value={formData.codigo}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Tipo de Unidad</label>
              <select name="tipo" value={formData.tipo} onChange={handleChange}>
                <option value="División">División</option>
                <option value="Brigada">Brigada</option>
                <option value="Regimiento">Regimiento</option>
                <option value="Batallón">Batallón</option>
                <option value="Compañía">Compañía</option>
                <option value="Escuela Militar">Escuela Militar</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Nombre Oficial de la Unidad *</label>
            <input
              type="text"
              name="nombre"
              placeholder="ej: 31ª Brigada de Infantería"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Región Militar</label>
              <select name="region_militar" value={formData.region_militar} onChange={handleChange}>
                <option value="I División (Norte)">I División (Norte)</option>
                <option value="II División (Centro)">II División (Centro)</option>
                <option value="III División (Sur)">III División (Sur)</option>
                <option value="IV División (VRAEM)">IV División (VRAEM)</option>
                <option value="V División (Oriente)">V División (Oriente)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Cuartel Base / Ubicación</label>
              <input
                type="text"
                name="cuartel_base"
                placeholder="ej: Cuartel 9 de Diciembre, Huancayo"
                value={formData.cuartel_base}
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
              <span>Guardar Unidad</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

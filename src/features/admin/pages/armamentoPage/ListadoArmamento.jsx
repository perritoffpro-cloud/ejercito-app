import React from 'react';
import { Search, Plus, Edit, Trash2, Shield, Crosshair, Filter } from 'lucide-react';

export default function ListadoArmamento({
  armamento,
  searchTerm,
  setSearchTerm,
  selectedTipo,
  setSelectedTipo,
  onAbrirRegistrar,
  onAbrirEditar,
  onAbrirEliminar,
}) {
  const tipos = ['Todos', 'Fusil de Asalto', 'Pistola', 'Ametralladora', 'Subfusil', 'Francotirador'];

  const filtered = armamento.filter((a) => {
    const textMatch = `${a.numero_serie} ${a.modelo} ${a.calibre} ${a.ubicacion_almacen}`.toLowerCase().includes(searchTerm.toLowerCase());
    const tipoMatch = selectedTipo === 'Todos' || !selectedTipo ? true : a.tipo === selectedTipo;
    return textMatch && tipoMatch;
  });

  return (
    <div className="innovex-module-wrapper">
      <div className="innovex-toolbar">
        <div className="innovex-search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por nro. serie, modelo, calibre o armería..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="innovex-filter-group">
          <Filter size={16} className="filter-icon" />
          <select
            className="filter-select"
            value={selectedTipo}
            onChange={(e) => setSelectedTipo(e.target.value)}
          >
            {tipos.map((t) => (
              <option key={t} value={t}>{t === 'Todos' ? 'Todos los tipos' : t}</option>
            ))}
          </select>

          <button onClick={onAbrirRegistrar} className="btn-primary-action">
            <Plus size={17} />
            <span>Registrar Armamento</span>
          </button>
        </div>
      </div>

      <div className="innovex-table-card">
        <table className="innovex-table">
          <thead>
            <tr>
              <th>Nro. Serie</th>
              <th>Tipo de Arma</th>
              <th>Modelo Oficial</th>
              <th>Calibre</th>
              <th>Estado Operativo</th>
              <th>Ubicación / Polvorín</th>
              <th className="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-muted">
                  No se encontró armamento registrado con los criterios seleccionados.
                </td>
              </tr>
            ) : (
              filtered.map((arma) => (
                <tr key={arma.id}>
                  <td>
                    <span className="mono-badge">{arma.numero_serie}</span>
                  </td>
                  <td>
                    <span className="font-semibold text-light">{arma.tipo}</span>
                  </td>
                  <td>{arma.modelo}</td>
                  <td>
                    <span className="calibre-pill">{arma.calibre}</span>
                  </td>
                  <td>
                    <span className={`status-pill ${arma.estado_operativo?.includes('Asignado') ? 'status-active' : 'status-pending'}`}>
                      {arma.estado_operativo}
                    </span>
                  </td>
                  <td>{arma.ubicacion_almacen}</td>
                  <td className="text-right">
                    <div className="actions-cell">
                      <button
                        onClick={() => onAbrirEditar(arma)}
                        className="btn-icon-table edit"
                        title="Modificar especificación"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => onAbrirEliminar(arma)}
                        className="btn-icon-table delete"
                        title="Dar de baja arma"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

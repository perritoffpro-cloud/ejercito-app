import React from 'react';
import { Search, Plus, Edit, Trash2, Clock, ShieldCheck, Filter } from 'lucide-react';

export default function ListadoGuardia({
  guardias,
  searchTerm,
  setSearchTerm,
  selectedPuesto,
  setSelectedPuesto,
  onAbrirRegistrar,
  onAbrirEditar,
  onAbrirEliminar,
}) {
  const puestos = [
    'Todos',
    'Prevención Principal',
    'Garita Torreón Norte',
    'Garita Torreón Sur',
    'Polvorín Central',
    'Patrulla Perimétrica',
    'Armería de Batallón',
  ];

  const filtered = guardias.filter((g) => {
    const textMatch = `${g.efectivo} ${g.puesto} ${g.turno}`.toLowerCase().includes(searchTerm.toLowerCase());
    const puestoMatch = selectedPuesto === 'Todos' || !selectedPuesto ? true : g.puesto === selectedPuesto;
    return textMatch && puestoMatch;
  });

  return (
    <div className="innovex-module-wrapper">
      <div className="innovex-toolbar">
        <div className="innovex-search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por soldado de servicio, puesto o turno..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="innovex-filter-group">
          <Filter size={16} className="filter-icon" />
          <select
            className="filter-select"
            value={selectedPuesto}
            onChange={(e) => setSelectedPuesto(e.target.value)}
          >
            {puestos.map((p) => (
              <option key={p} value={p}>{p === 'Todos' ? 'Todos los puestos' : p}</option>
            ))}
          </select>

          <button onClick={onAbrirRegistrar} className="btn-primary-action">
            <Plus size={17} />
            <span>Asignar Guardia</span>
          </button>
        </div>
      </div>

      <div className="innovex-table-card">
        <table className="innovex-table">
          <thead>
            <tr>
              <th>Efectivo Militar</th>
              <th>Puesto Táctico</th>
              <th>Fecha de Servicio</th>
              <th>Turno de Guardia</th>
              <th>Estado del Servicio</th>
              <th className="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-6 text-muted">
                  No se encontraron asignaciones de guardia con los filtros aplicados.
                </td>
              </tr>
            ) : (
              filtered.map((g) => (
                <tr key={g.id}>
                  <td>
                    <span className="font-semibold text-light">{g.efectivo}</span>
                  </td>
                  <td>
                    <span className="puesto-pill">{g.puesto}</span>
                  </td>
                  <td>{g.fecha_servicio}</td>
                  <td>
                    <div className="turno-box">
                      <Clock size={13} />
                      <span>{g.turno}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${g.estado?.includes('Cumplido') ? 'status-active' : 'status-pending'}`}>
                      {g.estado}
                    </span>
                  </td>
                  <td className="text-right">
                    <div className="actions-cell">
                      <button
                        onClick={() => onAbrirEditar(g)}
                        className="btn-icon-table edit"
                        title="Modificar turno o puesto"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => onAbrirEliminar(g)}
                        className="btn-icon-table delete"
                        title="Remover guardia"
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

import React from 'react';
import { Search, Plus, Edit, Trash2, Building, MapPin, Filter } from 'lucide-react';

export default function ListadoUnidad({
  unidades,
  searchTerm,
  setSearchTerm,
  selectedRegion,
  setSelectedRegion,
  onAbrirRegistrar,
  onAbrirEditar,
  onAbrirEliminar,
}) {
  const regiones = [
    'Todas',
    'I División (Norte)',
    'II División (Centro)',
    'III División (Sur)',
    'IV División (VRAEM)',
    'V División (Oriente)',
  ];

  const filtered = unidades.filter((u) => {
    const textMatch = `${u.codigo} ${u.nombre} ${u.cuartel_base}`.toLowerCase().includes(searchTerm.toLowerCase());
    const regMatch = selectedRegion === 'Todas' || !selectedRegion ? true : u.region_militar === selectedRegion;
    return textMatch && regMatch;
  });

  return (
    <div className="innovex-module-wrapper">
      <div className="innovex-toolbar">
        <div className="innovex-search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por código, nombre o cuartel base..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="innovex-filter-group">
          <Filter size={16} className="filter-icon" />
          <select
            className="filter-select"
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
          >
            {regiones.map((r) => (
              <option key={r} value={r}>{r === 'Todas' ? 'Todas las Divisiones' : r}</option>
            ))}
          </select>

          <button onClick={onAbrirRegistrar} className="btn-primary-action">
            <Plus size={17} />
            <span>Registrar Unidad</span>
          </button>
        </div>
      </div>

      <div className="innovex-table-card">
        <table className="innovex-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre de la Unidad</th>
              <th>Tipo</th>
              <th>División Territorial</th>
              <th>Cuartel / Fuerte Base</th>
              <th className="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-6 text-muted">
                  No se encontraron unidades militares registradas.
                </td>
              </tr>
            ) : (
              filtered.map((u) => (
                <tr key={u.id}>
                  <td>
                    <span className="mono-badge">{u.codigo}</span>
                  </td>
                  <td>
                    <span className="font-semibold text-light">{u.nombre}</span>
                  </td>
                  <td>
                    <span className="status-pill status-active">{u.tipo}</span>
                  </td>
                  <td>
                    <span className="text-sm">{u.region_militar}</span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} className="text-gold" />
                      <span>{u.cuartel_base}</span>
                    </span>
                  </td>
                  <td className="text-right">
                    <div className="actions-cell">
                      <button
                        onClick={() => onAbrirEditar(u)}
                        className="btn-icon-table edit"
                        title="Modificar unidad"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => onAbrirEliminar(u)}
                        className="btn-icon-table delete"
                        title="Eliminar unidad"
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

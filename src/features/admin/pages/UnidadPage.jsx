import React, { useState, useEffect } from 'react';
import { listarUnidades, registrarUnidad, actualizarUnidad, eliminarUnidad } from '../../../services/unidad/UnidadMethods';
import ListadoUnidad from './unidadPage/ListadoUnidad';
import RegistrarUnidadForm from './unidadPage/RegistrarUnidadForm';
import EditarUnidadForm from './unidadPage/EditarUnidadForm';
import EliminarUnidadModal from './unidadPage/EliminarUnidadModal';
import Loading from '../../../components/Loading';
import Notificaciones from '../../../components/Notificaciones';

export default function UnidadPage() {
  const [unidades, setUnidades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('Todas');

  // Modales
  const [modalRegistrar, setModalRegistrar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [unidadSeleccionada, setUnidadSeleccionada] = useState(null);

  // Alerta
  const [notif, setNotif] = useState(null);

  const cargarDatos = async () => {
    try {
      const data = await listarUnidades();
      setUnidades(data || []);
    } catch {
      setNotif({ type: 'error', message: 'Error al sincronizar unidades' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleGuardar = async (nuevaUnidad) => {
    await registrarUnidad(nuevaUnidad);
    setNotif({ type: 'success', message: 'Unidad militar dada de alta exitosamente' });
    await cargarDatos();
  };

  const handleActualizar = async (id, datosActualizados) => {
    await actualizarUnidad(id, datosActualizados);
    setNotif({ type: 'success', message: 'Datos de la unidad actualizados' });
    await cargarDatos();
  };

  const handleConfirmarEliminar = async (id) => {
    await eliminarUnidad(id);
    setNotif({ type: 'success', message: 'Unidad dada de baja' });
    await cargarDatos();
  };

  if (loading) return <Loading message="Cargando brigadas y cuarteles del Ejército..." />;

  return (
    <div className="admin-page-container">
      <Notificaciones notification={notif} onClose={() => setNotif(null)} />

      <div className="admin-page-header">
        <div>
          <span className="page-category-badge">DESPLIEGUE TERRITORIAL · CUARTELES</span>
          <h1 className="admin-page-title">Unidades, Brigadas y Batallones</h1>
          <p className="admin-page-subtitle">
            Organización militar por divisiones territoriales, fuertes y guarniciones del Perú.
          </p>
        </div>
      </div>

      <ListadoUnidad
        unidades={unidades}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        onAbrirRegistrar={() => setModalRegistrar(true)}
        onAbrirEditar={(u) => {
          setUnidadSeleccionada(u);
          setModalEditar(true);
        }}
        onAbrirEliminar={(u) => {
          setUnidadSeleccionada(u);
          setModalEliminar(true);
        }}
      />

      <RegistrarUnidadForm
        isOpen={modalRegistrar}
        onClose={() => setModalRegistrar(false)}
        onGuardar={handleGuardar}
      />

      <EditarUnidadForm
        isOpen={modalEditar}
        onClose={() => setModalEditar(false)}
        unidad={unidadSeleccionada}
        onActualizar={handleActualizar}
      />

      <EliminarUnidadModal
        isOpen={modalEliminar}
        onClose={() => setModalEliminar(false)}
        unidad={unidadSeleccionada}
        onConfirmar={handleConfirmarEliminar}
      />
    </div>
  );
}

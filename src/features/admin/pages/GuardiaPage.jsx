import React, { useState, useEffect } from 'react';
import { listarGuardias, registrarGuardia, actualizarGuardia, eliminarGuardia } from '../../../services/guardia/GuardiaMethods';
import ListadoGuardia from './guardiaPage/ListadoGuardia';
import RegistrarGuardiaForm from './guardiaPage/RegistrarGuardiaForm';
import EditarGuardiaForm from './guardiaPage/EditarGuardiaForm';
import EliminarGuardiaModal from './guardiaPage/EliminarGuardiaModal';
import Loading from '../../../components/Loading';
import Notificaciones from '../../../components/Notificaciones';

export default function GuardiaPage() {
  const [guardias, setGuardias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPuesto, setSelectedPuesto] = useState('Todos');

  // Modales
  const [modalRegistrar, setModalRegistrar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [guardiaSeleccionada, setGuardiaSeleccionada] = useState(null);

  // Alerta
  const [notif, setNotif] = useState(null);

  const cargarDatos = async () => {
    try {
      const data = await listarGuardias();
      setGuardias(data || []);
    } catch {
      setNotif({ type: 'error', message: 'Error al sincronizar rol de guardia' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleGuardar = async (nuevaGuardia) => {
    await registrarGuardia(nuevaGuardia);
    setNotif({ type: 'success', message: 'Servicio de guardia asignado exitosamente' });
    await cargarDatos();
  };

  const handleActualizar = async (id, datosActualizados) => {
    await actualizarGuardia(id, datosActualizados);
    setNotif({ type: 'success', message: 'Turno de guardia actualizado' });
    await cargarDatos();
  };

  const handleConfirmarEliminar = async (id) => {
    await eliminarGuardia(id);
    setNotif({ type: 'success', message: 'Turno cancelado' });
    await cargarDatos();
  };

  if (loading) return <Loading message="Cargando rol de servicios y seguridad de cuartel..." />;

  return (
    <div className="admin-page-container">
      <Notificaciones notification={notif} onClose={() => setNotif(null)} />

      <div className="admin-page-header">
        <div>
          <span className="page-category-badge">SEGURIDAD CASTRENSE · CUARTEL</span>
          <h1 className="admin-page-title">Rol de Servicios y Guardias</h1>
          <p className="admin-page-subtitle">
            Cuadrante de vigilancia por turnos (Torreones, Polvorín Central, Prevención y Patrullas).
          </p>
        </div>
      </div>

      <ListadoGuardia
        guardias={guardias}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedPuesto={selectedPuesto}
        setSelectedPuesto={setSelectedPuesto}
        onAbrirRegistrar={() => setModalRegistrar(true)}
        onAbrirEditar={(g) => {
          setGuardiaSeleccionada(g);
          setModalEditar(true);
        }}
        onAbrirEliminar={(g) => {
          setGuardiaSeleccionada(g);
          setModalEliminar(true);
        }}
      />

      <RegistrarGuardiaForm
        isOpen={modalRegistrar}
        onClose={() => setModalRegistrar(false)}
        onGuardar={handleGuardar}
      />

      <EditarGuardiaForm
        isOpen={modalEditar}
        onClose={() => setModalEditar(false)}
        guardia={guardiaSeleccionada}
        onActualizar={handleActualizar}
      />

      <EliminarGuardiaModal
        isOpen={modalEliminar}
        onClose={() => setModalEliminar(false)}
        guardia={guardiaSeleccionada}
        onConfirmar={handleConfirmarEliminar}
      />
    </div>
  );
}

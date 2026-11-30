import React, { useState, useEffect } from 'react';
import { listarArmamento, registrarArmamento, actualizarArmamento, eliminarArmamento } from '../../../services/armamento/ArmamentoMethods';
import ListadoArmamento from './armamentoPage/ListadoArmamento';
import RegistrarArmamentoForm from './armamentoPage/RegistrarArmamentoForm';
import EditarArmamentoForm from './armamentoPage/EditarArmamentoForm';
import EliminarArmamentoModal from './armamentoPage/EliminarArmamentoModal';
import Loading from '../../../components/Loading';
import Notificaciones from '../../../components/Notificaciones';

export default function ArmamentoPage() {
  const [armamento, setArmamento] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTipo, setSelectedTipo] = useState('Todos');

  // Modales
  const [modalRegistrar, setModalRegistrar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [armaSeleccionada, setArmaSeleccionada] = useState(null);

  // Alerta
  const [notif, setNotif] = useState(null);

  const cargarDatos = async () => {
    try {
      const data = await listarArmamento();
      setArmamento(data || []);
    } catch {
      setNotif({ type: 'error', message: 'Error al sincronizar armamento' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleGuardar = async (nuevaArma) => {
    await registrarArmamento(nuevaArma);
    setNotif({ type: 'success', message: 'Armamento ingresado al parque exitosamente' });
    await cargarDatos();
  };

  const handleActualizar = async (id, datosActualizados) => {
    await actualizarArmamento(id, datosActualizados);
    setNotif({ type: 'success', message: 'Datos del armamento actualizados' });
    await cargarDatos();
  };

  const handleConfirmarEliminar = async (id) => {
    await eliminarArmamento(id);
    setNotif({ type: 'success', message: 'Arma dada de baja del polvorín' });
    await cargarDatos();
  };

  if (loading) return <Loading message="Cargando parque de armamento y arsenales..." />;

  return (
    <div className="admin-page-container">
      <Notificaciones notification={notif} onClose={() => setNotif(null)} />

      <div className="admin-page-header">
        <div>
          <span className="page-category-badge">LOGÍSTICA MILITAR · MATERIAL DE GUERRA</span>
          <h1 className="admin-page-title">Parque de Armamento y Arsenales</h1>
          <p className="admin-page-subtitle">
            Control de fusiles de asalto, municiones, números de serie y estado operativo por polvorín.
          </p>
        </div>
      </div>

      <ListadoArmamento
        armamento={armamento}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedTipo={selectedTipo}
        setSelectedTipo={setSelectedTipo}
        onAbrirRegistrar={() => setModalRegistrar(true)}
        onAbrirEditar={(a) => {
          setArmaSeleccionada(a);
          setModalEditar(true);
        }}
        onAbrirEliminar={(a) => {
          setArmaSeleccionada(a);
          setModalEliminar(true);
        }}
      />

      <RegistrarArmamentoForm
        isOpen={modalRegistrar}
        onClose={() => setModalRegistrar(false)}
        onGuardar={handleGuardar}
      />

      <EditarArmamentoForm
        isOpen={modalEditar}
        onClose={() => setModalEditar(false)}
        arma={armaSeleccionada}
        onActualizar={handleActualizar}
      />

      <EliminarArmamentoModal
        isOpen={modalEliminar}
        onClose={() => setModalEliminar(false)}
        arma={armaSeleccionada}
        onConfirmar={handleConfirmarEliminar}
      />
    </div>
  );
}

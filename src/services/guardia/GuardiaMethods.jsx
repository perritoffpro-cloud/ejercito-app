import AxiosAPI from '../../utils/axiosConfig';
import { INITIAL_GUARDIAS, getLocalStorageList, saveLocalStorageList } from '../../utils/mockData';

const STORAGE_KEY = 'guardias_data';

export async function listarGuardias() {
  try {
    const response = await AxiosAPI.get('/guardias');
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      saveLocalStorageList(STORAGE_KEY, response.data);
      return response.data;
    }
    return getLocalStorageList(STORAGE_KEY, INITIAL_GUARDIAS);
  } catch {
    return getLocalStorageList(STORAGE_KEY, INITIAL_GUARDIAS);
  }
}

export async function registrarGuardia(guardiaData) {
  try {
    const response = await AxiosAPI.post('/guardias', guardiaData);
    return response.data;
  } catch {
    const list = getLocalStorageList(STORAGE_KEY, INITIAL_GUARDIAS);
    const nuevo = {
      ...guardiaData,
      id: Date.now(),
      estado: guardiaData.estado || 'Programado',
      fecha_servicio: guardiaData.fecha_servicio || new Date().toISOString().split('T')[0],
    };
    list.unshift(nuevo);
    saveLocalStorageList(STORAGE_KEY, list);
    return nuevo;
  }
}

export async function actualizarGuardia(id, guardiaData) {
  try {
    const response = await AxiosAPI.put(`/guardias/${id}`, guardiaData);
    return response.data;
  } catch {
    const list = getLocalStorageList(STORAGE_KEY, INITIAL_GUARDIAS);
    const idx = list.findIndex((g) => String(g.id) === String(id));
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...guardiaData };
      saveLocalStorageList(STORAGE_KEY, list);
      return list[idx];
    }
    return guardiaData;
  }
}

export async function eliminarGuardia(id) {
  try {
    const response = await AxiosAPI.delete(`/guardias/${id}`);
    return response.data;
  } catch {
    let list = getLocalStorageList(STORAGE_KEY, INITIAL_GUARDIAS);
    list = list.filter((g) => String(g.id) !== String(id));
    saveLocalStorageList(STORAGE_KEY, list);
    return { success: true };
  }
}

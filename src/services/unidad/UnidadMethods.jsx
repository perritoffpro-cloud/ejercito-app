import AxiosAPI from '../../utils/axiosConfig';
import { INITIAL_UNIDADES, getLocalStorageList, saveLocalStorageList } from '../../utils/mockData';

const STORAGE_KEY = 'unidades_data';

export async function listarUnidades() {
  try {
    const response = await AxiosAPI.get('/unidades');
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      saveLocalStorageList(STORAGE_KEY, response.data);
      return response.data;
    }
    return getLocalStorageList(STORAGE_KEY, INITIAL_UNIDADES);
  } catch {
    return getLocalStorageList(STORAGE_KEY, INITIAL_UNIDADES);
  }
}

export async function registrarUnidad(unidadData) {
  try {
    const response = await AxiosAPI.post('/unidades', unidadData);
    return response.data;
  } catch {
    const list = getLocalStorageList(STORAGE_KEY, INITIAL_UNIDADES);
    const nuevo = {
      ...unidadData,
      id: Date.now(),
      codigo: unidadData.codigo || `UNID-${Math.floor(10 + Math.random() * 90)}`,
    };
    list.unshift(nuevo);
    saveLocalStorageList(STORAGE_KEY, list);
    return nuevo;
  }
}

export async function actualizarUnidad(id, unidadData) {
  try {
    const response = await AxiosAPI.put(`/unidades/${id}`, unidadData);
    return response.data;
  } catch {
    const list = getLocalStorageList(STORAGE_KEY, INITIAL_UNIDADES);
    const idx = list.findIndex((u) => String(u.id) === String(id));
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...unidadData };
      saveLocalStorageList(STORAGE_KEY, list);
      return list[idx];
    }
    return unidadData;
  }
}

export async function eliminarUnidad(id) {
  try {
    const response = await AxiosAPI.delete(`/unidades/${id}`);
    return response.data;
  } catch {
    let list = getLocalStorageList(STORAGE_KEY, INITIAL_UNIDADES);
    list = list.filter((u) => String(u.id) !== String(id));
    saveLocalStorageList(STORAGE_KEY, list);
    return { success: true };
  }
}

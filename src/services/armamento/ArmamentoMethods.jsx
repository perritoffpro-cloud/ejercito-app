import AxiosAPI from '../../utils/axiosConfig';
import { INITIAL_ARMAMENTO, getLocalStorageList, saveLocalStorageList } from '../../utils/mockData';

const STORAGE_KEY = 'armamento_data';

export async function listarArmamento() {
  try {
    const response = await AxiosAPI.get('/armamento');
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      saveLocalStorageList(STORAGE_KEY, response.data);
      return response.data;
    }
    return getLocalStorageList(STORAGE_KEY, INITIAL_ARMAMENTO);
  } catch {
    return getLocalStorageList(STORAGE_KEY, INITIAL_ARMAMENTO);
  }
}

export async function registrarArmamento(armaData) {
  try {
    const response = await AxiosAPI.post('/armamento', armaData);
    return response.data;
  } catch {
    const list = getLocalStorageList(STORAGE_KEY, INITIAL_ARMAMENTO);
    const nuevo = {
      ...armaData,
      id: Date.now(),
      estado_operativo: armaData.estado_operativo || 'Operativo en Armería',
      ubicacion_almacen: armaData.ubicacion_almacen || 'Armería Central',
    };
    list.unshift(nuevo);
    saveLocalStorageList(STORAGE_KEY, list);
    return nuevo;
  }
}

export async function actualizarArmamento(id, armaData) {
  try {
    const response = await AxiosAPI.put(`/armamento/${id}`, armaData);
    return response.data;
  } catch {
    const list = getLocalStorageList(STORAGE_KEY, INITIAL_ARMAMENTO);
    const idx = list.findIndex((a) => String(a.id) === String(id));
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...armaData };
      saveLocalStorageList(STORAGE_KEY, list);
      return list[idx];
    }
    return armaData;
  }
}

export async function eliminarArmamento(id) {
  try {
    const response = await AxiosAPI.delete(`/armamento/${id}`);
    return response.data;
  } catch {
    let list = getLocalStorageList(STORAGE_KEY, INITIAL_ARMAMENTO);
    list = list.filter((a) => String(a.id) !== String(id));
    saveLocalStorageList(STORAGE_KEY, list);
    return { success: true };
  }
}

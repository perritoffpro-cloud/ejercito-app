import AxiosAPI from '../../utils/axiosConfig';

export async function loginUsuario(credenciales) {
  const response = await AxiosAPI.post('/auth/login', credenciales);
  return response.data;
}

export async function registrarUsuario(usuarioData) {
  const response = await AxiosAPI.post('/auth/register', usuarioData);
  return response.data;
}

export async function obtenerEstadisticasDashboard() {
  const response = await AxiosAPI.get('/dashboard/stats');
  return response.data;
}

export async function subirImagen(base64Data) {
  const response = await AxiosAPI.post('/uploads', { data: base64Data });
  return response.data;
}

// Datos iniciales de contingencia (Offline Mock Data)
// Las imágenes se importan directamente desde 'src/asset/' siguiendo el estándar Innovex Corp

import fotoQuispe from '../asset/1873aa71-d347-4342-9724-9137dd9c1b87.jpg';
import fotoRojas from '../asset/cadete-rojas.jpg';
import fotoSalazar from '../asset/cadete-salazar.jpg';
import fotoTello from '../asset/cadete-tello.jpg';
import fotoMendoza from '../asset/cadete-mendoza.jpg';
import fotoVargas from '../asset/cadete-vargas.jpg';
import fotoCastillo from '../asset/cadete-castillo.jpg';
import fotoFerrer from '../asset/cadete-ferrer.jpg';

import fotoDiana from '../asset/rutina-diana.jpg';
import fotoObstaculos from '../asset/rutina-obstaculos.jpg';
import fotoOrdenCerrado from '../asset/rutina-orden-cerrado.jpg';
import fotoTactica from '../asset/rutina-tactica.jpg';

import fotoAscensos from '../asset/evento-ascensos.jpg';
import fotoAyacucho from '../asset/evento-ayacucho.jpg';
import fotoIzamiento from '../asset/evento-izamiento.jpg';
import fotoSimulacro from '../asset/evento-simulacro.jpg';

import fotoAguirre from '../asset/postulante-aguirre.jpg';
import fotoAlvarado from '../asset/postulante-alvarado.jpg';
import fotoCondor from '../asset/postulante-condor.jpg';
import fotoLara from '../asset/postulante-lara.jpg';

export const INITIAL_RANGOS = [
  { id: 1, nombre: 'Soldado', orden: 1, categoria: 'Tropa' },
  { id: 2, nombre: 'Cabo', orden: 2, categoria: 'Tropa' },
  { id: 3, nombre: 'Sargento Segundo', orden: 3, categoria: 'Suboficial' },
  { id: 4, nombre: 'Sargento Primero', orden: 4, categoria: 'Suboficial' },
  { id: 5, nombre: 'Suboficial', orden: 5, categoria: 'Suboficial' },
  { id: 6, nombre: 'Alférez', orden: 6, categoria: 'Oficial' },
  { id: 7, nombre: 'Teniente', orden: 7, categoria: 'Oficial' },
  { id: 8, nombre: 'Capitán', orden: 8, categoria: 'Oficial' },
  { id: 9, nombre: 'Mayor', orden: 9, categoria: 'Oficial Superior' },
  { id: 10, nombre: 'Comandante', orden: 10, categoria: 'Oficial Superior' },
  { id: 11, nombre: 'Coronel', orden: 11, categoria: 'Oficial Superior' },
  { id: 12, nombre: 'General', orden: 12, categoria: 'General' },
];

export const INITIAL_CADETES = [
  {
    id: 1,
    nombres: 'Luis Alberto',
    apellidos: 'Quispe Huamán',
    dni: '72145830',
    rango_id: 1,
    rango: 'Soldado',
    nivel: 'Nuevo',
    fisico: 62,
    tactico: 48,
    disciplina: 70,
    unidad: 'Batallón de Instrucción Huánuco',
    fecha_ingreso: '2026-08-03',
    imagen: fotoQuispe,
  },
  {
    id: 2,
    nombres: 'Marco Antonio',
    apellidos: 'Rojas Vela',
    dni: '73301298',
    rango_id: 1,
    rango: 'Soldado',
    nivel: 'Nuevo',
    fisico: 71,
    tactico: 55,
    disciplina: 66,
    unidad: 'Batallón de Instrucción Huánuco',
    fecha_ingreso: '2026-08-03',
    imagen: fotoRojas,
  },
  {
    id: 3,
    nombres: 'Diego Armando',
    apellidos: 'Salazar Cruz',
    dni: '70988412',
    rango_id: 2,
    rango: 'Cabo',
    nivel: 'Nuevo',
    fisico: 78,
    tactico: 64,
    disciplina: 82,
    unidad: 'Brigada de Montaña N.º 31',
    fecha_ingreso: '2026-03-15',
    imagen: fotoSalazar,
  },
  {
    id: 4,
    nombres: 'Jhon Edwin',
    apellidos: 'Tello Paredes',
    dni: '71456723',
    rango_id: 2,
    rango: 'Cabo',
    nivel: 'Avanzado',
    fisico: 84,
    tactico: 77,
    disciplina: 88,
    unidad: 'Brigada de Montaña N.º 31',
    fecha_ingreso: '2025-02-10',
    imagen: fotoTello,
  },
  {
    id: 5,
    nombres: 'Carlos Eduardo',
    apellidos: 'Mendoza Ríos',
    dni: '45672301',
    rango_id: 3,
    rango: 'Sargento Segundo',
    nivel: 'Avanzado',
    fisico: 88,
    tactico: 81,
    disciplina: 90,
    unidad: 'Regimiento de Infantería N.º 5',
    fecha_ingreso: '2023-06-21',
    imagen: fotoMendoza,
  },
  {
    id: 6,
    nombres: 'Rosa María',
    apellidos: 'Vargas Lozano',
    dni: '46120987',
    rango_id: 6,
    rango: 'Alférez',
    nivel: 'Avanzado',
    fisico: 82,
    tactico: 90,
    disciplina: 94,
    unidad: 'Escuela Militar de Chorrillos',
    fecha_ingreso: '2022-01-12',
    imagen: fotoVargas,
  },
  {
    id: 7,
    nombres: 'Pedro Pablo',
    apellidos: 'Castillo Ayala',
    dni: '41230876',
    rango_id: 7,
    rango: 'Teniente',
    nivel: 'Avanzado',
    fisico: 86,
    tactico: 92,
    disciplina: 91,
    unidad: 'Escuela Militar de Chorrillos',
    fecha_ingreso: '2020-09-01',
    imagen: fotoCastillo,
  },
  {
    id: 8,
    nombres: 'Ana Lucía',
    apellidos: 'Ferrer Ugarte',
    dni: '40876512',
    rango_id: 8,
    rango: 'Capitán',
    nivel: 'Avanzado',
    fisico: 90,
    tactico: 95,
    disciplina: 97,
    unidad: 'Comando de Operaciones Especiales',
    fecha_ingreso: '2017-04-18',
    imagen: fotoFerrer,
  },
];

export const INITIAL_RUTINAS = [
  {
    id: 1,
    titulo: 'Diana y acondicionamiento',
    tipo: 'Entrenamiento físico',
    frecuencia: 'Diaria',
    dia_semana: 'Lunes a Viernes',
    hora: '05:30',
    duracion_min: 90,
    rango_id: null,
    nivel: 'Todos',
    descripcion: 'Trote de 5 km, flexiones, abdominales y barras en patio principal.',
    imagen: fotoDiana,
  },
  {
    id: 2,
    titulo: 'Pista de obstáculos militares',
    tipo: 'Entrenamiento físico',
    frecuencia: 'Semanal',
    dia_semana: 'Miércoles',
    hora: '07:00',
    duracion_min: 120,
    rango_id: 1,
    nivel: 'Nuevo',
    descripcion: 'Circuito con muro de asalto, cuerda suspendida y túnel de arrastre.',
    imagen: fotoObstaculos,
  },
  {
    id: 3,
    titulo: 'Orden cerrado y manejo de fusil',
    tipo: 'Instrucción de combate',
    frecuencia: 'Diaria',
    dia_semana: 'Lunes a Viernes',
    hora: '09:00',
    duracion_min: 120,
    rango_id: null,
    nivel: 'Nuevo',
    descripcion: 'Formaciones marciales, protocolo ceremonial y desarme de armamento reglamentario.',
    imagen: fotoOrdenCerrado,
  },
  {
    id: 4,
    titulo: 'Táctica de pequeñas unidades',
    tipo: 'Instrucción de combate',
    frecuencia: 'Semanal',
    dia_semana: 'Jueves',
    hora: '08:00',
    duracion_min: 180,
    rango_id: 5,
    nivel: 'Avanzado',
    descripcion: 'Planeamiento militar, navegación terrestre con brújula y conducción de patrullas.',
    imagen: fotoTactica,
  },
];

export const INITIAL_EVENTOS = [
  {
    id: 1,
    titulo: 'Ceremonia General de Ascensos',
    tipo: 'Ceremonia',
    fecha: '2026-12-08',
    hora: '10:00',
    lugar: 'Patio de Honor - Escuela Militar Chorrillos',
    descripcion: 'Graduación de cadetes y ascenso al grado militar inmediato superior con altas autoridades.',
    imagen: fotoAscensos,
  },
  {
    id: 2,
    titulo: 'Conmemoración Batalla de Ayacucho',
    tipo: 'Fecha clave',
    fecha: '2026-12-09',
    hora: '09:00',
    lugar: 'Pampa de la Quinua, Ayacucho',
    descripcion: 'Homenaje cívico patriótico solemne al heroísmo y la consolidación de la independencia.',
    imagen: fotoAyacucho,
  },
  {
    id: 3,
    titulo: 'Izamiento Dominical del Pabellón',
    tipo: 'Ceremonia',
    fecha: '2026-11-30',
    hora: '08:00',
    lugar: 'Plaza Bolognesi, Lima',
    descripcion: 'Ceremonia castrense con la banda de música militar y delegaciones de las FF.AA.',
    imagen: fotoIzamiento,
  },
  {
    id: 4,
    titulo: 'Simulacro Táctico de Intervención',
    tipo: 'Simulacro',
    fecha: '2026-12-15',
    hora: '06:00',
    lugar: 'Base de Operaciones Especiales',
    descripcion: 'Ejercicio nocturno y diurno de despliegue rápido ante escenarios de emergencia.',
    imagen: fotoSimulacro,
  },
];

export const INITIAL_INSCRIPCIONES = [
  {
    id: 1,
    nombres: 'Jorge Luis',
    apellidos: 'Aguirre Peña',
    dni: '78451290',
    fecha_nacimiento: '2005-04-12',
    telefono: '987654321',
    direccion: 'Av. Arequipa 1234, Lima',
    talla_cm: 178,
    peso_kg: 72.5,
    eval_medica: 'Apto',
    eval_fisica: 88,
    estado: 'Aprobado',
    imagen: fotoAguirre,
  },
  {
    id: 2,
    nombres: 'María Elena',
    apellidos: 'Alvarado Quispe',
    dni: '76543218',
    fecha_nacimiento: '2006-08-20',
    telefono: '912345678',
    direccion: 'Jr. Junín 567, Trujillo',
    talla_cm: 165,
    peso_kg: 58.0,
    eval_medica: 'Apto',
    eval_fisica: 82,
    estado: 'Aprobado',
    imagen: fotoAlvarado,
  },
  {
    id: 3,
    nombres: 'Kevin David',
    apellidos: 'Cóndor Flores',
    dni: '73456789',
    fecha_nacimiento: '2005-11-05',
    telefono: '945678123',
    direccion: 'Calle San Martín 890, Arequipa',
    talla_cm: 180,
    peso_kg: 75.0,
    eval_medica: 'Pendiente',
    eval_fisica: 70,
    estado: 'Pendiente',
    imagen: fotoCondor,
  },
  {
    id: 4,
    nombres: 'Lucía Beatriz',
    apellidos: 'Lara Silva',
    dni: '79123456',
    fecha_nacimiento: '2006-02-14',
    telefono: '978123456',
    direccion: 'Av. Bolognesi 432, Cusco',
    talla_cm: 168,
    peso_kg: 60.0,
    eval_medica: 'Pendiente',
    eval_fisica: 75,
    estado: 'Pendiente',
    imagen: fotoLara,
  },
];

export const INITIAL_ARMAMENTO = [
  { id: 1, numero_serie: 'FAL-762-08912', tipo: 'Fusil de Asalto', modelo: 'FN FAL 50-00', calibre: '7.62 x 51 mm NATO', estado_operativo: 'Asignado en Servicio', ubicacion_almacen: 'Armería de Batallón Yanag' },
  { id: 2, numero_serie: 'FAL-762-08913', tipo: 'Fusil de Asalto', modelo: 'FN FAL 50-00', calibre: '7.62 x 51 mm NATO', estado_operativo: 'Asignado en Servicio', ubicacion_almacen: 'Armería de Batallón Yanag' },
  { id: 3, numero_serie: 'SCAR-556-01429', tipo: 'Fusil de Asalto', modelo: 'FN SCAR-L Standard', calibre: '5.56 x 45 mm NATO', estado_operativo: 'Asignado en Servicio', ubicacion_almacen: 'Armería 31ª Brigada' },
  { id: 4, numero_serie: 'SCAR-556-01430', tipo: 'Fusil de Asalto', modelo: 'FN SCAR-L Standard', calibre: '5.56 x 45 mm NATO', estado_operativo: 'Operativo en Armería', ubicacion_almacen: 'Armería 31ª Brigada' },
  { id: 5, numero_serie: 'GALIL-556-07110', tipo: 'Fusil de Asalto', modelo: 'IWI Galil ACE 22', calibre: '5.56 x 45 mm NATO', estado_operativo: 'Operativo en Armería', ubicacion_almacen: 'Polvorín Central Huánuco' },
  { id: 6, numero_serie: 'BROW-9MM-45812', tipo: 'Pistola', modelo: 'Browning BDA', calibre: '9 x 19 mm Parabellum', estado_operativo: 'Asignado en Servicio', ubicacion_almacen: 'Armería Oficiales Chorrillos' },
  { id: 7, numero_serie: 'MAG-762-00341', tipo: 'Ametralladora', modelo: 'FN MAG 58', calibre: '7.62 x 51 mm NATO', estado_operativo: 'Operativo en Armería', ubicacion_almacen: 'Armería Pesada Regimiento 5' },
  { id: 8, numero_serie: 'BAR-308-00918', tipo: 'Francotirador', modelo: 'Accuracy AW-308', calibre: '7.62 x 51 mm NATO', estado_operativo: 'Asignado en Servicio', ubicacion_almacen: 'Bóveda Especial Fuerzas Especiales' },
];

export const INITIAL_UNIDADES = [
  { id: 1, codigo: 'EMCH-01', nombre: 'Escuela Militar de Chorrillos Coronel Francisco Bolognesi', tipo: 'Escuela Militar', region_militar: 'II División (Centro)', cuartel_base: 'Chorrillos, Lima' },
  { id: 2, codigo: 'BRIG-31', nombre: '31ª Brigada de Infantería', tipo: 'Brigada', region_militar: 'II División (Centro)', cuartel_base: 'Cuartel 9 de Diciembre, Huancayo' },
  { id: 3, codigo: 'BAT-INST-06', nombre: 'Batallón de Instrucción Militar N.º 6', tipo: 'Batallón', region_militar: 'II División (Centro)', cuartel_base: 'Cuartel Yanag, Huánuco' },
  { id: 4, codigo: 'REG-INF-05', nombre: 'Regimiento de Infantería Motorizada N.º 5', tipo: 'Regimiento', region_militar: 'III División (Sur)', cuartel_base: 'Fuerte Bolognesi, Arequipa' },
  { id: 5, codigo: 'COE-01', nombre: '1ª Brigada de Fuerzas Especiales (Comandos)', tipo: 'Brigada', region_militar: 'II División (Centro)', cuartel_base: 'Base Las Palmas, Surco' },
  { id: 6, codigo: 'DIV-IV', nombre: 'Comando Especial VRAEM', tipo: 'División', region_militar: 'IV División (VRAEM)', cuartel_base: 'Pichari, Cusco' },
];

export const INITIAL_GUARDIAS = [
  { id: 1, cadete_id: 1, efectivo: 'Luis Alberto Quispe Huamán', puesto: 'Garita Torreón Norte', fecha_servicio: '2026-11-22', turno: '00:00 - 04:00', estado: 'Cumplido con Relevo' },
  { id: 2, cadete_id: 2, efectivo: 'Marco Antonio Rojas Vela', puesto: 'Garita Torreón Sur', fecha_servicio: '2026-11-22', turno: '04:00 - 08:00', estado: 'Cumplido con Relevo' },
  { id: 3, cadete_id: 3, efectivo: 'Diego Armando Salazar Cruz', puesto: 'Prevención Principal', fecha_servicio: '2026-11-22', turno: '08:00 - 12:00', estado: 'Cumplido con Relevo' },
  { id: 4, cadete_id: 4, efectivo: 'Jhon Edwin Tello Paredes', puesto: 'Polvorín Central', fecha_servicio: '2026-11-22', turno: '12:00 - 16:00', estado: 'Cumplido con Relevo' },
  { id: 5, cadete_id: 5, efectivo: 'Carlos Eduardo Mendoza Ríos', puesto: 'Patrulla Perimétrica', fecha_servicio: '2026-11-22', turno: '16:00 - 20:00', estado: 'Programado' },
];

// Helper para sincronizar con localStorage
export function getLocalStorageList(key, initial) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    // Si la data en cache tiene rutas viejas (/assets/), migrar a los imports reales
    if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0].imagen === 'string' && parsed[0].imagen.startsWith('/assets/')) {
      localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    return parsed;
  } catch {
    return initial;
  }
}

export function saveLocalStorageList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) {
    console.warn('Error guardando en localStorage:', e);
  }
}

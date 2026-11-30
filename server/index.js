import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import pool from './db.js';
import authRoutes from './routes/auth.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import cadetesRoutes from './routes/cadetes.routes.js';
import armamentoRoutes from './routes/armamento.routes.js';
import unidadesRoutes from './routes/unidades.routes.js';
import guardiasRoutes from './routes/guardias.routes.js';
import rutinasRoutes from './routes/rutinas.routes.js';
import eventosRoutes from './routes/eventos.routes.js';
import inscripcionesRoutes from './routes/inscripciones.routes.js';
import rangosRoutes from './routes/rangos.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares Globales
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging básico militar en desarrollo
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] 🎖️ ${req.method} ${req.originalUrl}`);
  next();
});

// Rutas de la API Militar
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/cadetes', cadetesRoutes);
app.use('/api/armamento', armamentoRoutes);
app.use('/api/unidades', unidadesRoutes);
app.use('/api/guardias', guardiasRoutes);
app.use('/api/rutinas', rutinasRoutes);
app.use('/api/eventos', eventosRoutes);
app.use('/api/inscripciones', inscripcionesRoutes);
app.use('/api/rangos', rangosRoutes);

// Endpoint de Diagnóstico y Salud Operativa
app.get('/api/health', async (req, res) => {
  try {
    const [result] = await pool.query('SELECT 1 + 1 AS db_check, NOW() AS db_time');
    res.json({
      status: 'ONLINE',
      sistema: 'Centro de Mando Operativo - Ejército del Perú',
      database: 'ejercito_bd (MySQL)',
      db_status: result ? 'Conectado Conforme' : 'Error',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: 'DEGRADED',
      database: 'Error al conectar con ejercito_bd',
      error: err.message,
    });
  }
});

// Manejador 404 para rutas API no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Ruta API militar no encontrada: ${req.method} ${req.originalUrl}`,
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🪖 SERVIDOR MILITAR ONLINE EN PUERTO: ${PORT}`);
  console.log(`📡 URL API: http://localhost:${PORT}/api`);
  console.log(`🛡️ BASE DE DATOS: ejercito_bd (MySQL)`);
  console.log(`=======================================================`);
});

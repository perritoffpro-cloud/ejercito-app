import { Router } from 'express';
import pool from '../db.js';

const router = Router();

/**
 * GET /api/dashboard/stats
 * Estadísticas en tiempo real del Centro de Mando desde MySQL
 */
router.get('/stats', async (req, res) => {
  try {
    const [viewStats] = await pool.query('SELECT * FROM vw_estadisticas_mando LIMIT 1');
    const [totalCadetes] = await pool.query('SELECT COUNT(*) as total FROM cadetes');
    const [totalArmas] = await pool.query('SELECT COUNT(*) as total FROM armamento');
    const [totalUnidades] = await pool.query('SELECT COUNT(*) as total FROM unidades');
    const [totalGuardias] = await pool.query('SELECT COUNT(*) as total FROM guardias_servicios');
    const [totalRutinas] = await pool.query('SELECT COUNT(*) as total FROM rutinas');
    const [totalEventos] = await pool.query('SELECT COUNT(*) as total FROM eventos');
    const [totalInscripciones] = await pool.query('SELECT COUNT(*) as total FROM inscripciones');

    const v = viewStats[0] || {};

    return res.json({
      success: true,
      data: {
        total_efectivos: totalCadetes[0]?.total || 0,
        efectivos_nuevos: v.efectivos_nuevos || 0,
        efectivos_avanzados: v.efectivos_avanzados || 0,
        armas_en_polvorin: v.armas_en_polvorin || 0,
        armas_en_patrullaje: v.armas_en_patrullaje || 0,
        total_armamento: totalArmas[0]?.total || 0,
        total_unidades: totalUnidades[0]?.total || 0,
        total_guardias: totalGuardias[0]?.total || 0,
        total_rutinas: totalRutinas[0]?.total || 0,
        total_eventos: totalEventos[0]?.total || 0,
        postulantes_en_evaluacion: totalInscripciones[0]?.total || 0,
        promedio_fisico_global: Number(v.promedio_fisico_global) || 80,
        promedio_tactico_global: Number(v.promedio_tactico_global) || 75,
        promedio_disciplina_global: Number(v.promedio_disciplina_global) || 85,
      },
    });
  } catch (error) {
    console.error('Error en dashboard stats:', error);
    return res.status(500).json({
      success: false,
      message: 'Error al consultar métricas del Centro de Mando.',
      error: error.message,
    });
  }
});

export default router;

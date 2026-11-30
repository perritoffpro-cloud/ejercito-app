import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/guardias - Listar guardias con datos del efectivo militar
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        g.id,
        g.cadete_id,
        CONCAT(c.nombres, ' ', c.apellidos) AS efectivo,
        c.dni,
        r.nombre AS grado_militar,
        g.puesto,
        DATE_FORMAT(g.fecha_servicio, '%Y-%m-%d') AS fecha_servicio,
        g.turno,
        g.estado
      FROM guardias_servicios g
      LEFT JOIN cadetes c ON g.cadete_id = c.id
      LEFT JOIN rangos r ON c.rango_id = r.id
      ORDER BY g.fecha_servicio DESC, g.turno ASC
    `);
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/guardias
router.post('/', async (req, res) => {
  const { cadete_id, puesto, fecha_servicio, turno, estado } = req.body;
  if (!cadete_id || !puesto || !fecha_servicio || !turno) {
    return res.status(400).json({ success: false, message: 'Todos los campos son requeridos para programar guardia.' });
  }

  try {
    const [result] = await pool.query(`
      INSERT INTO guardias_servicios (cadete_id, puesto, fecha_servicio, turno, estado)
      VALUES (?, ?, ?, ?, ?)
    `, [cadete_id, puesto, fecha_servicio, turno, estado || 'Programado']);

    return res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/guardias/:id
router.put('/:id', async (req, res) => {
  const { cadete_id, puesto, fecha_servicio, turno, estado } = req.body;
  try {
    await pool.query(`
      UPDATE guardias_servicios SET
        cadete_id = COALESCE(?, cadete_id),
        puesto = COALESCE(?, puesto),
        fecha_servicio = COALESCE(?, fecha_servicio),
        turno = COALESCE(?, turno),
        estado = COALESCE(?, estado)
      WHERE id = ?
    `, [cadete_id, puesto, fecha_servicio, turno, estado, req.params.id]);

    return res.json({ success: true, message: 'Servicio de guardia actualizado' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/guardias/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM guardias_servicios WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Servicio de guardia desprogramado' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

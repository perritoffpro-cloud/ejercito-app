import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/eventos
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        id,
        titulo,
        tipo,
        DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha,
        TIME_FORMAT(hora, '%H:%i') AS hora,
        lugar,
        descripcion
      FROM eventos
      ORDER BY fecha ASC
    `);
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/eventos
router.post('/', async (req, res) => {
  const { titulo, tipo, fecha, hora, lugar, descripcion } = req.body;
  if (!titulo || !fecha) {
    return res.status(400).json({ success: false, message: 'Título y Fecha son obligatorios.' });
  }

  try {
    const [result] = await pool.query(`
      INSERT INTO eventos (titulo, tipo, fecha, hora, lugar, descripcion)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [titulo.trim(), tipo || 'Ceremonia', fecha, hora || '08:00:00', lugar || 'Patio de Honor', descripcion || null]);

    return res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/eventos/:id
router.put('/:id', async (req, res) => {
  const { titulo, tipo, fecha, hora, lugar, descripcion } = req.body;
  try {
    await pool.query(`
      UPDATE eventos SET
        titulo = COALESCE(?, titulo),
        tipo = COALESCE(?, tipo),
        fecha = COALESCE(?, fecha),
        hora = COALESCE(?, hora),
        lugar = COALESCE(?, lugar),
        descripcion = COALESCE(?, descripcion)
      WHERE id = ?
    `, [titulo, tipo, fecha, hora, lugar, descripcion, req.params.id]);

    return res.json({ success: true, message: 'Evento militar actualizado' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/eventos/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM eventos WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Evento eliminado del calendario castrense' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/rutinas
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        id,
        titulo,
        tipo,
        frecuencia,
        dia_semana,
        TIME_FORMAT(hora, '%H:%i') AS hora,
        duracion_min,
        nivel,
        descripcion
      FROM rutinas
      ORDER BY id ASC
    `);
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/rutinas
router.post('/', async (req, res) => {
  const { titulo, tipo, frecuencia, dia_semana, hora, duracion_min, nivel, descripcion } = req.body;
  if (!titulo || !tipo || !hora) {
    return res.status(400).json({ success: false, message: 'Título, Tipo y Hora son obligatorios.' });
  }

  try {
    const [result] = await pool.query(`
      INSERT INTO rutinas (titulo, tipo, frecuencia, dia_semana, hora, duracion_min, nivel, descripcion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [titulo.trim(), tipo, frecuencia || 'Diaria', dia_semana || null, hora, duracion_min || 60, nivel || 'Todos', descripcion || null]);

    return res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/rutinas/:id
router.put('/:id', async (req, res) => {
  const { titulo, tipo, frecuencia, dia_semana, hora, duracion_min, nivel, descripcion } = req.body;
  try {
    await pool.query(`
      UPDATE rutinas SET
        titulo = COALESCE(?, titulo),
        tipo = COALESCE(?, tipo),
        frecuencia = COALESCE(?, frecuencia),
        dia_semana = COALESCE(?, dia_semana),
        hora = COALESCE(?, hora),
        duracion_min = COALESCE(?, duracion_min),
        nivel = COALESCE(?, nivel),
        descripcion = COALESCE(?, descripcion)
      WHERE id = ?
    `, [titulo, tipo, frecuencia, dia_semana, hora, duracion_min, nivel, descripcion, req.params.id]);

    return res.json({ success: true, message: 'Instrucción militar actualizada' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/rutinas/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM rutinas WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Rutina eliminada del cronograma de instrucción' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

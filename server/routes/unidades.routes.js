import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/unidades
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM unidades ORDER BY id ASC');
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/unidades
router.post('/', async (req, res) => {
  const { codigo, nombre, tipo, region_militar, cuartel_base } = req.body;
  if (!codigo || !nombre || !cuartel_base) {
    return res.status(400).json({ success: false, message: 'Código, Nombre y Cuartel son obligatorios.' });
  }

  try {
    const [result] = await pool.query(`
      INSERT INTO unidades (codigo, nombre, tipo, region_militar, cuartel_base)
      VALUES (?, ?, ?, ?, ?)
    `, [codigo.trim(), nombre.trim(), tipo || 'Batallón', region_militar || 'II División (Centro)', cuartel_base.trim()]);

    return res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/unidades/:id
router.put('/:id', async (req, res) => {
  const { codigo, nombre, tipo, region_militar, cuartel_base } = req.body;
  try {
    await pool.query(`
      UPDATE unidades SET
        codigo = COALESCE(?, codigo),
        nombre = COALESCE(?, nombre),
        tipo = COALESCE(?, tipo),
        region_militar = COALESCE(?, region_militar),
        cuartel_base = COALESCE(?, cuartel_base)
      WHERE id = ?
    `, [codigo, nombre, tipo, region_militar, cuartel_base, req.params.id]);

    return res.json({ success: true, message: 'Unidad militar actualizada correctamente' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/unidades/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM unidades WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Unidad militar eliminada del escalafón' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/armamento
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM armamento ORDER BY id DESC');
    return res.json(rows);
  } catch (error) {
    console.error('Error al listar armamento:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/armamento/:id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM armamento WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Arma no encontrada' });
    return res.json(rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// POST /api/armamento
router.post('/', async (req, res) => {
  const { numero_serie, tipo, modelo, calibre, estado_operativo, ubicacion_almacen } = req.body;

  if (!numero_serie || !modelo || !calibre) {
    return res.status(400).json({ success: false, message: 'Número de Serie, Modelo y Calibre son obligatorios.' });
  }

  try {
    const [existente] = await pool.query('SELECT id FROM armamento WHERE numero_serie = ?', [numero_serie.trim()]);
    if (existente.length > 0) {
      return res.status(409).json({ success: false, message: 'El número de serie de armamento ya está registrado en el polvorín.' });
    }

    const [result] = await pool.query(`
      INSERT INTO armamento (numero_serie, tipo, modelo, calibre, estado_operativo, ubicacion_almacen)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [
      numero_serie.trim(),
      tipo || 'Fusil de Asalto',
      modelo.trim(),
      calibre.trim(),
      estado_operativo || 'Operativo en Armería',
      ubicacion_almacen || 'Armería Central de Batallón'
    ]);

    return res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/armamento/:id
router.put('/:id', async (req, res) => {
  const { numero_serie, tipo, modelo, calibre, estado_operativo, ubicacion_almacen } = req.body;
  try {
    await pool.query(`
      UPDATE armamento SET
        numero_serie = COALESCE(?, numero_serie),
        tipo = COALESCE(?, tipo),
        modelo = COALESCE(?, modelo),
        calibre = COALESCE(?, calibre),
        estado_operativo = COALESCE(?, estado_operativo),
        ubicacion_almacen = COALESCE(?, ubicacion_almacen)
      WHERE id = ?
    `, [numero_serie, tipo, modelo, calibre, estado_operativo, ubicacion_almacen, req.params.id]);

    return res.json({ success: true, message: 'Armamento actualizado correctamente' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/armamento/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM armamento WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Arma dada de baja del polvorín' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/inscripciones
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        id,
        nombres,
        apellidos,
        CONCAT(nombres, ' ', apellidos) AS nombre_completo,
        dni,
        DATE_FORMAT(fecha_nacimiento, '%Y-%m-%d') AS fecha_nacimiento,
        telefono,
        direccion,
        talla_cm,
        peso_kg,
        eval_medica,
        eval_fisica,
        estado
      FROM inscripciones
      ORDER BY id DESC
    `);
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/inscripciones - Registro de postulante con DNI ÚNICO
router.post('/', async (req, res) => {
  const { nombres, apellidos, dni, fecha_nacimiento, telefono, direccion, talla_cm, peso_kg, eval_medica, eval_fisica, estado } = req.body;

  if (!nombres || !apellidos || !dni || !fecha_nacimiento) {
    return res.status(400).json({ success: false, message: 'Nombres, Apellidos, DNI y Fecha de Nacimiento son requeridos.' });
  }

  const cleanDni = String(dni).trim();
  if (cleanDni.length !== 8) {
    return res.status(400).json({ success: false, message: 'El DNI debe tener 8 dígitos numéricos.' });
  }

  try {
    const [existente] = await pool.query('SELECT id FROM inscripciones WHERE dni = ?', [cleanDni]);
    if (existente.length > 0) {
      return res.status(409).json({ success: false, message: 'El postulante con este DNI ya se encuentra registrado en el proceso de admisión.' });
    }

    const [result] = await pool.query(`
      INSERT INTO inscripciones (nombres, apellidos, dni, fecha_nacimiento, telefono, direccion, talla_cm, peso_kg, eval_medica, eval_fisica, estado)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      nombres.trim(),
      apellidos.trim(),
      cleanDni,
      fecha_nacimiento,
      telefono || null,
      direccion || null,
      talla_cm || 170,
      peso_kg || 70,
      eval_medica || 'Pendiente',
      Number(eval_fisica) || 0,
      estado || 'Pendiente'
    ]);

    return res.status(201).json({ id: result.insertId, ...req.body, dni: cleanDni });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/inscripciones/:id
router.put('/:id', async (req, res) => {
  const { nombres, apellidos, dni, fecha_nacimiento, telefono, direccion, talla_cm, peso_kg, eval_medica, eval_fisica, estado } = req.body;
  try {
    await pool.query(`
      UPDATE inscripciones SET
        nombres = COALESCE(?, nombres),
        apellidos = COALESCE(?, apellidos),
        dni = COALESCE(?, dni),
        fecha_nacimiento = COALESCE(?, fecha_nacimiento),
        telefono = COALESCE(?, telefono),
        direccion = COALESCE(?, direccion),
        talla_cm = COALESCE(?, talla_cm),
        peso_kg = COALESCE(?, peso_kg),
        eval_medica = COALESCE(?, eval_medica),
        eval_fisica = COALESCE(?, eval_fisica),
        estado = COALESCE(?, estado)
      WHERE id = ?
    `, [nombres, apellidos, dni, fecha_nacimiento, telefono, direccion, talla_cm, peso_kg, eval_medica, eval_fisica, estado, req.params.id]);

    return res.json({ success: true, message: 'Expediente de postulación actualizado' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/inscripciones/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM inscripciones WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Postulante eliminado del proceso de admisión' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

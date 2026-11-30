import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/cadetes - Listar todos los cadetes con rangos y unidades
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        c.id,
        c.dni,
        c.nombres,
        c.apellidos,
        CONCAT(c.nombres, ' ', c.apellidos) AS nombre,
        r.nombre AS rango,
        c.rango_id,
        COALESCE(u.nombre, c.unidad) AS unidad,
        c.unidad_id,
        c.nivel,
        c.fisico,
        c.tactico,
        c.disciplina,
        DATE_FORMAT(c.fecha_ingreso, '%Y-%m-%d') AS fecha_ingreso,
        c.imagen
      FROM cadetes c
      LEFT JOIN rangos r ON c.rango_id = r.id
      LEFT JOIN unidades u ON c.unidad_id = u.id
      ORDER BY r.orden DESC, c.id DESC
    `);
    return res.json(rows);
  } catch (error) {
    console.error('Error al listar cadetes:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/cadetes/:id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM cadetes WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Cadete no encontrado' });
    return res.json(rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// POST /api/cadetes - Registrar nuevo cadete con DNI único
router.post('/', async (req, res) => {
  const { nombres, apellidos, dni, rango_id, unidad_id, unidad, nivel, fisico, tactico, disciplina, fecha_ingreso, imagen } = req.body;

  if (!nombres || !apellidos || !dni) {
    return res.status(400).json({ success: false, message: 'Nombres, Apellidos y DNI son obligatorios.' });
  }

  const cleanDni = String(dni).trim();
  if (cleanDni.length !== 8) {
    return res.status(400).json({ success: false, message: 'El DNI debe tener 8 dígitos numéricos.' });
  }

  try {
    const [existente] = await pool.query('SELECT id FROM cadetes WHERE dni = ?', [cleanDni]);
    if (existente.length > 0) {
      return res.status(409).json({ success: false, message: 'Ya existe un militar registrado con este DNI.' });
    }

    const [result] = await pool.query(`
      INSERT INTO cadetes (nombres, apellidos, dni, rango_id, unidad_id, unidad, nivel, fisico, tactico, disciplina, fecha_ingreso, imagen)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      nombres.trim(),
      apellidos.trim(),
      cleanDni,
      rango_id || 1,
      unidad_id || 1,
      unidad || 'Centro de Instrucción Militar',
      nivel || 'Nuevo',
      Number(fisico) || 75,
      Number(tactico) || 70,
      Number(disciplina) || 85,
      fecha_ingreso || new Date().toISOString().split('T')[0],
      imagen || null
    ]);

    const nuevoCadete = {
      id: result.insertId,
      ...req.body,
      dni: cleanDni,
      nombre: `${nombres.trim()} ${apellidos.trim()}`,
    };

    return res.status(201).json(nuevoCadete);
  } catch (error) {
    console.error('Error al registrar cadete:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/cadetes/:id
router.put('/:id', async (req, res) => {
  const { nombres, apellidos, dni, rango_id, unidad_id, unidad, nivel, fisico, tactico, disciplina, fecha_ingreso, imagen } = req.body;
  const id = req.params.id;

  try {
    await pool.query(`
      UPDATE cadetes SET
        nombres = COALESCE(?, nombres),
        apellidos = COALESCE(?, apellidos),
        dni = COALESCE(?, dni),
        rango_id = COALESCE(?, rango_id),
        unidad_id = COALESCE(?, unidad_id),
        unidad = COALESCE(?, unidad),
        nivel = COALESCE(?, nivel),
        fisico = COALESCE(?, fisico),
        tactico = COALESCE(?, tactico),
        disciplina = COALESCE(?, disciplina),
        fecha_ingreso = COALESCE(?, fecha_ingreso),
        imagen = COALESCE(?, imagen)
      WHERE id = ?
    `, [nombres, apellidos, dni, rango_id, unidad_id, unidad, nivel, fisico, tactico, disciplina, fecha_ingreso, imagen, id]);

    return res.json({ success: true, message: 'Cadete actualizado correctamente', id });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/cadetes/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM cadetes WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Cadete dado de baja exitosamente' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/rangos
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM rangos ORDER BY orden ASC');
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

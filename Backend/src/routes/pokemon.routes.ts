import { Router, Request, Response } from 'express';
import db from '../db';

const router = Router();

// GET /api/items - Obtener todos los Pokémon
router.get('/', async (req: Request, res: Response) => {
  try {
    const { rows } = await db.query('SELECT id, name, image_url FROM pokemons ORDER BY id ASC');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener los Pokémon:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/items/:id - Obtener un Pokémon por su ID
router.get('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const { rows } = await db.query('SELECT * FROM pokemons WHERE id = $1', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Pokémon no encontrado' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(`Error al obtener el Pokémon con ID ${id}:`, error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});



export default router;

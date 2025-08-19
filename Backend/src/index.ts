import express, { Request, Response } from 'express';
import cors from 'cors';
import db from './db';
import initializeDatabase from './scripts/init-db';
import pokemonRoutes from './routes/pokemon.routes';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/items', pokemonRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('¡Servidor Backend funcionando!');
});

app.get('/ping', async (req: Request, res: Response) => {
  try {
    const result = await db.query('SELECT NOW()');
    res.json({
      message: 'Conexión con la base de datos exitosa',
      timestamp: result.rows[0].now,
    });
  } catch (error) {
    console.error('Error al conectar con la base de datos', error);
    res.status(500).json({ error: 'Error al conectar con la base de datos' });
  }
});

const startServer = async () => {
  await initializeDatabase();
  app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
  });
};

startServer();

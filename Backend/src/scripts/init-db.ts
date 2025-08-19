import db from '../db';
import axios from 'axios';

// Interfaces para tipar los datos de la API
interface PokemonListItem {
  name: string;
  url: string;
}

interface PokemonDetails {
  id: number;
  name: string;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
}

const POKEAPI_URL = 'https://pokeapi.co/api/v2/pokemon?limit=20';

async function initializeDatabase() {
  try {
    console.log('Iniciando la inicialización de la base de datos...');

    // Crear la tabla 
    await db.query(`
      CREATE TABLE IF NOT EXISTS pokemons (
        id INTEGER PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        image_url VARCHAR(255) NOT NULL,
        details_url VARCHAR(255) NOT NULL
      );
    `);

    console.log('Tabla \'pokemons\' creada o ya existente.');

    // Verificar si la tabla ya tiene datos
    const { rows } = await db.query('SELECT COUNT(*) FROM pokemons');
    if (parseInt(rows[0].count, 10) > 0) {
      console.log('La base de datos ya está poblada. Saltando inicialización.');
      return;
    }

    console.log('Poblando la base de datos con datos de la PokeAPI...');

    // Obtener la lista de Pokémon
    const listResponse = await axios.get<{ results: PokemonListItem[] }>(POKEAPI_URL);
    const pokemonList = listResponse.data.results;

    // Obtener detalles de cada Pokémon e insertarlos
    for (const pokemon of pokemonList) {
      const detailsResponse = await axios.get<PokemonDetails>(pokemon.url);
      const details = detailsResponse.data;
      
      const newPokemon = {
        id: details.id,
        name: details.name,
        imageUrl: details.sprites.other['official-artwork'].front_default,
        detailsUrl: pokemon.url
      };

      await db.query(
        'INSERT INTO pokemons (id, name, image_url, details_url) VALUES ($1, $2, $3, $4)',
        [newPokemon.id, newPokemon.name, newPokemon.imageUrl, newPokemon.detailsUrl]
      );
      console.log(`- ${newPokemon.name} insertado en la base de datos.`);
    }

    console.log('¡Base de datos poblada exitosamente!');

  } catch (error) {
    console.error('Error durante la inicialización de la base de datos:', error);
    // Salir del proceso si hay un error crítico durante la inicialización
    process.exit(1);
  }
}

export default initializeDatabase;

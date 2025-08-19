import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

// Interfaces para tipar los datos
export interface PokemonListItem {
  id: number;
  name: string;
  image_url: string;
}

export interface PokemonDetail extends PokemonListItem {
  height: number;
  weight: number;
  types: { 
    type: { 
      name: string; 
    } 
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class Api {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:4000/api/items'; // URL del Backend local

  constructor() { }

  // Obtener todos los Pokémon desde el backend
  getItems(): Observable<PokemonListItem[]> {
    return this.http.get<PokemonListItem[]>(this.apiUrl);
  }

  // Obtener un Pokémon por su ID desde el backend
  getItem(id: number): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${this.apiUrl}/${id}`);
  }
}

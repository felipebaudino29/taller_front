// src/app/services/artworks.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Define una interfaz simple para la estructura de la data (opcional pero buena práctica)
export interface Artwork {
  id: number;
  title: string;
  artist_title: string;
  thumbnail: {
    alt_text: string;
    width: number;
    height: number;
  };
  image_id: string; // Necesario para construir la URL de la imagen
}

// Define la estructura de la respuesta de la API
export interface ArtworksResponse {
  data: Artwork[];
  // El resto de la metadata no es esencial para este práctico
}

@Injectable({
  providedIn: 'root'
})
export class ArtworksService {
  private apiUrl = 'https://api.artic.edu/api/v1/artworks';

  constructor(private http: HttpClient) { }

  // Obtiene una lista limitada de obras de arte
  getArtworks(limit: number = 6): Observable<ArtworksResponse> {
    // Usamos el campo 'fields' para solicitar solo la información que necesitamos, optimizando la respuesta.
    const fields = 'id,title,artist_title,thumbnail,image_id';
    return this.http.get<ArtworksResponse>(`${this.apiUrl}?limit=${limit}&fields=${fields}`);
  }

  // Helper para construir la URL de la imagen (la API requiere una base URL separada)
  getImageUrl(image_id: string): string {
    // URL base de la API de imágenes del Art Institute of Chicago
    return `https://www.artic.edu/iiif/2/${image_id}/full/843,/0/default.jpg`;
  }
}
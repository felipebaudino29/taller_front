// src/app/pages/proyectos/proyectos.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importaciones del servicio y la interfaz
import { ArtworksService, Artwork } from '../../services/artworks';

@Component({
  selector: 'app-proyectos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
  providers: [ArtworksService] // El servicio está a nivel 'root', pero lo inyectamos de forma clásica
})
export class ProyectosComponent implements OnInit {
  
  artworks: Artwork[] = [];
  loading = true;

  constructor(private artworksService: ArtworksService) {}

  ngOnInit(): void {
    this.artworksService.getArtworks(6).subscribe({
      next: (response) => {
        this.artworks = response.data;
        this.loading = false;
        console.log('Datos de la API cargados:', this.artworks);
      },
      error: (err) => {
        console.error('Error al obtener obras de arte', err);
        this.loading = false;
        this.artworks = []; // Vaciar en caso de error
      }
    });
  }

  getImageUrl(id: string): string {
    return this.artworksService.getImageUrl(id);
  }
}
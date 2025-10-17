// src/app/app.ts

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// CORRECCIÓN: Quitamos la extensión y dejamos el nombre de la carpeta (Header/Footer),
// que es la forma en que Angular resuelve las rutas a los archivos .ts dentro de esas carpetas.
// Si tu archivo se llama 'header.ts', Angular lo resuelve así:
import { HeaderComponent } from './shared/header/header'; 
import { FooterComponent } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'cv-angular';
}
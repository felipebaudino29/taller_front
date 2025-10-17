// src/app/shared/header/header.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // Necesario para routerLink en el template

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink], // RouterLink debe importarse para usarse en el HTML
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent { // <--- ¡Asegúrate de que 'export' esté aquí!
}
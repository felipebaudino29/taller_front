// src/app/app.config.ts

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // REMOVIDO: provideForms (se importa en cada componente con ReactiveFormsModule)
    provideHttpClient() // Necesario para la API de arte
  ]
};
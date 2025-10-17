// src/main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <--- Importa la clase del archivo app.ts

// Arranca la aplicación con el componente principal.
bootstrapApplication(AppComponent, appConfig) 
  .catch((err) => console.error(err));
// src/app/app.routes.ts

import { Routes } from '@angular/router';
// Las importaciones SIN EXTENSIÓN son la convención correcta
import { HomeComponent } from './pages/home/home'; 
import { ContactoFormComponent } from './pages/contacto-form/contacto-form'; 
import { ProyectosComponent } from './pages/proyectos/proyectos'; 
import { AdminComponent } from './pages/admin/admin'; 

// Las clases deben estar exportadas en sus respectivos .ts (Ver punto 2)
// import { authGuard } from '../guards/auth'; 


export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Felipe Baudino - CV' },
  { path: 'contacto', component: ContactoFormComponent, title: 'Contacto' },
  { path: 'proyectos', component: ProyectosComponent, title: 'Proyectos y Arte' },

  {
    path: 'admin',
    component: AdminComponent,
    // canActivate: [authGuard],
    title: 'Panel de Administración (Privado)'
  },
  
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
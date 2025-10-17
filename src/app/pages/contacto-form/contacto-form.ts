// src/app/pages/contacto-form/contacto-form.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importaciones para Formularios Reactivos
import { 
  FormBuilder, 
  FormGroup, 
  Validators,
  ReactiveFormsModule // <--- Importar aquí para componentes Standalone
} from '@angular/forms';

@Component({
  selector: 'app-contacto-form',
  standalone: true,
  // Necesitamos CommonModule y ReactiveFormsModule para usar la lógica del formulario
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './contacto-form.html',
  styleUrl: './contacto-form.css'
})
export class ContactoFormComponent implements OnInit {
  
  contactoForm!: FormGroup;

  // Inyectamos FormBuilder para construir el formulario
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Inicializamos el formulario con todos sus controles y validadores
    this.contactoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [
        Validators.pattern(/^\+?\d[\d\s\-()]{6,}$/)
      ]], // Opcional, pero con patrón
      servicio: ['', Validators.required],
      fecha: [''], // Opcional
      hora: [''], // Opcional
      mensaje: ['', [Validators.required, Validators.minLength(10)]],
      terminos: [false, Validators.requiredTrue] // Debe ser true
    });
  }

  // Método para enviar el formulario
  onSubmit() {
    if (this.contactoForm.valid) {
      console.log('Formulario válido, enviando datos:', this.contactoForm.value);
      alert('¡Consulta enviada! Revisa la consola.');
      // Aquí se enviaría a un servicio HTTP
      // this.contactoForm.reset();
    } else {
      console.error('Formulario inválido');
      // Marcar todos los campos como "tocados" para mostrar errores
      this.contactoForm.markAllAsTouched();
    }
  }
}
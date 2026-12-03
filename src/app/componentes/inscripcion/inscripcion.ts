import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-inscripcion',
  styleUrl: './inscripcion.scss',
  templateUrl: './inscripcion.html',
})
export class Inscripcion {
  modalAbierto = false;
  nombre = '';
  correo = '';
  telefono = '';
  apellido = '';
  
  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }

  enviarFormulario() {
    console.log('Nombre:', this.nombre);
    console.log('Apellido:', this.apellido);
    console.log('Correo:', this.correo);
    console.log('Teléfono:', this.telefono);
    this.cerrarModal();
  }
}

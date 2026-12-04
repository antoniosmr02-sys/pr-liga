import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';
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

  async enviarFormulario() {
    let datosFormulario = {
      nombre: this.nombre,
      correo: this.correo,
      telefono: this.telefono,
      apellido: this.apellido,
    };
    console.log('Datos del formulario:', datosFormulario);

    try {
      const response = await emailjs.send(
        'service_1jkut2x',
        'template_adjszma',
        datosFormulario,
        {publicKey: 'p4j1XmJH-2jKEVGLQ'});
      alert('Correo enviado con éxito:');
      this.nombre = '';
      this.correo = '';
      this.telefono = '';
      this.apellido = '';

      this.abrirModal();
    } catch (error) {
      alert('Error al enviar el correo:');
      console.error('Error al enviar el correo:', error);
    }
  }
}

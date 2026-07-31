import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { TicketService } from '../../services/ticket';
import { Ticket } from '../../models/ticket';

@Component({
  selector: 'app-ticket-form',
  imports: [FormsModule],
  templateUrl: './ticket-form.html',
  styleUrl: './ticket-form.css'
})
export class TicketForm {

  private ticketService = inject(TicketService);
  private router = inject(Router);

  guardando = signal(false);
  mensajeError = signal('');

  ticket: Ticket = {
    titulo: '',
    descripcion: '',
    categoria: 'Hardware',
    prioridad: 'Media',
    estado: 'Abierto',
    solicitante: '',
    tecnicoAsignado: 'Sin asignar'
  };

  guardarTicket(): void {

    this.mensajeError.set('');

    if (
      !this.ticket.titulo.trim() ||
      !this.ticket.descripcion.trim() ||
      !this.ticket.solicitante.trim()
    ) {
      this.mensajeError.set(
        'Complete el título, la descripción y el solicitante.'
      );
      return;
    }

    this.guardando.set(true);

    this.ticketService.crearTicket(this.ticket).subscribe({

      next: () => {

        this.guardando.set(false);

        alert('Ticket registrado correctamente');

        this.router.navigate(['/tickets']);

      },

      error: (error) => {

        console.error(error);

        this.guardando.set(false);

        this.mensajeError.set(
          'No se pudo registrar el ticket.'
        );

      }

    });

  }

}
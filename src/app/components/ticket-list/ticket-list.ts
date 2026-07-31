import { Component, OnInit, inject, signal } from '@angular/core';

import { TicketService } from '../../services/ticket';
import { Ticket } from '../../models/ticket';

@Component({
  selector: 'app-ticket-list',
  imports: [],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.css'
})
export class TicketList implements OnInit {

  private ticketService = inject(TicketService);

  tickets = signal<Ticket[]>([]);
  cargando = signal(true);
  mensajeError = signal('');

  ngOnInit(): void {
    this.cargarTickets();
  }

  cargarTickets(): void {
    this.cargando.set(true);
    this.mensajeError.set('');

    this.ticketService.obtenerTickets().subscribe({
      next: (respuesta) => {
        this.tickets.set(respuesta.tickets ?? []);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al obtener tickets:', error);

        this.mensajeError.set(
          'No se pudieron cargar los tickets.'
        );

        this.cargando.set(false);
      }
    });
  }

  eliminarTicket(id?: string): void {
    if (!id) {
      return;
    }

    const confirmar = confirm(
      '¿Está seguro de que desea eliminar este ticket?'
    );

    if (!confirmar) {
      return;
    }

    this.ticketService.eliminarTicket(id).subscribe({
      next: () => {
        alert('Ticket eliminado correctamente');
        this.cargarTickets();
      },
      error: (error) => {
        console.error('Error al eliminar el ticket:', error);
        alert('No se pudo eliminar el ticket.');
      }
    });
  }
}

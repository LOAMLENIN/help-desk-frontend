import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';

import { TicketService } from '../../services/ticket';
import { Ticket } from '../../models/ticket';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  private ticketService = inject(TicketService);

  tickets = signal<Ticket[]>([]);
  cargando = signal<boolean>(true);
  mensajeError = signal<string>('');

  totalTickets = computed(() => this.tickets().length);

  ticketsAbiertos = computed(() =>
    this.tickets().filter(
      ticket => ticket.estado === 'Abierto'
    ).length
  );

  ticketsEnProceso = computed(() =>
    this.tickets().filter(
      ticket => ticket.estado === 'En proceso'
    ).length
  );

  ticketsCerrados = computed(() =>
    this.tickets().filter(
      ticket => ticket.estado === 'Cerrado'
    ).length
  );

  ngOnInit(): void {
    this.cargarTickets();
  }

  cargarTickets(): void {
    this.cargando.set(true);
    this.mensajeError.set('');

    this.ticketService.obtenerTickets()
      .pipe(
        finalize(() => {
          this.cargando.set(false);
        })
      )
      .subscribe({
        next: (respuesta) => {
          console.log('Respuesta de la API:', respuesta);

          this.tickets.set(respuesta?.tickets ?? []);
        },
        error: (error) => {
          console.error('Error al obtener tickets:', error);

          this.mensajeError.set(
            'No se pudieron cargar los tickets. Verifique la conexión con la API.'
          );
        }
      });
  }
}
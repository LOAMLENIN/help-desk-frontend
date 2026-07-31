import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Ticket } from '../models/ticket';

export interface RespuestaTickets {
  cantidad: number;
  tickets: Ticket[];
}

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  private http = inject(HttpClient);

  private apiUrl = 'private apiUrl =
  'https://help-desk-backend-7yz8.onrender.com/api/tickets';

  obtenerTickets(): Observable<RespuestaTickets> {
    return this.http.get<RespuestaTickets>(
      `${this.apiUrl}?actualizacion=${Date.now()}`
    );
  }

  obtenerTicket(id: string): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.apiUrl}/${id}`);
  }

  crearTicket(ticket: Ticket): Observable<any> {
    return this.http.post(this.apiUrl, ticket);
  }

  actualizarTicket(id: string, ticket: Ticket): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, ticket);
  }

  eliminarTicket(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
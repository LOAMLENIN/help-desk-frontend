export interface Ticket {
  _id?: string;

  titulo: string;
  descripcion: string;

  categoria: string;
  prioridad: string;
  estado: string;

  solicitante: string;
  tecnicoAsignado: string;

  createdAt?: string;
  updatedAt?: string;
}
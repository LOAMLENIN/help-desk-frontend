import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { TicketForm } from './components/ticket-form/ticket-form';
import { TicketList } from './components/ticket-list/ticket-list';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'tickets',
    component: TicketList
  },
  {
    path: 'nuevo-ticket',
    component: TicketForm
  },
  {
    path: '**',
    redirectTo: ''
  }
];
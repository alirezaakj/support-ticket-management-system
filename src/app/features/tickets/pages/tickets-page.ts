import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TicketService } from '../ticket-service';

@Component({
  selector: 'app-tickets-page',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './tickets-page.html',
})
export class TicketsPage {
  private ticketService = inject(TicketService);
  tickets = this.ticketService.getAllTick();
}

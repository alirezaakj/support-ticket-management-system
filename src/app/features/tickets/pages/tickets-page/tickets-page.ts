import { DatePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { TicketService } from "../../services/ticket-service";

@Component({
  selector: "app-tickets-page",
  imports: [DatePipe, RouterLink],
  templateUrl: "./tickets-page.html",
  styleUrl: "./tickets-page.css",
})
export class TicketsPage {
  private ticketService = inject(TicketService);
  tickets = this.ticketService.getAllTick();

  ticketUrl(id: number): string {
    return "/tickets/" + id;
  }
}

import { DatePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { TicketService } from "../../services/ticket-service";
import { Ticket, TicketPriority, TicketStatus } from "../../models/ticket-model";
import { UserRoleService } from "../../../auth/services/user-role-service";

@Component({
  selector: "app-tickets-page",
  imports: [DatePipe, RouterLink],
  templateUrl: "./tickets-page.html",
  styleUrl: "./tickets-page.css",
})
export class TicketsPage {
  private ticketService = inject(TicketService);
  userRoleService = inject(UserRoleService);
  
  tickets = this.ticketService.getAllTick();

  ticketUrl(id: number): string {
    return "/tickets/" + id;
  }

  
statusFilter: "all" | TicketStatus = "all";
priorityFilter: "all" | TicketPriority = "all";

get filteredTickets(): Ticket[] {
  return this.tickets.filter(ticket => {
    const matchesStatus =
      this.statusFilter === "all" || ticket.status === this.statusFilter;
    const matchesPriority =
      this.priorityFilter === "all" || ticket.priority === this.priorityFilter;

    return matchesStatus && matchesPriority;
  });
}

changeStatusFilter(event: Event): void {
  const value = (event.target as HTMLSelectElement).value;
  this.statusFilter = value as "all" | TicketStatus;
}

changePriorityFilter(event: Event): void {
  const value = (event.target as HTMLSelectElement).value;
  this.priorityFilter = value as "all" | TicketPriority;
}

}

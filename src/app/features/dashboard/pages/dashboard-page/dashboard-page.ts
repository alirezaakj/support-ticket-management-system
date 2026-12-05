import { Component, inject } from "@angular/core";
import { TicketService } from "../../../tickets/services/ticket-service";

@Component({
  selector: "app-dashboard-page",
  standalone: true,
  templateUrl: "./dashboard-page.html",
  styleUrl: "./dashboard-page.css",
})
export class DashboardPage {

  private ticketService = inject(TicketService);
  tickets = this.ticketService.getAllTick();

  get totalCount(): number { //return all tickets number 
    return this.tickets.length;
  }

  get openCount(): number { //returns the number of "open" tikets
    return this.tickets.filter(ticket => ticket.status === "open").length;
  }

  get inProgressCount(): number { //returns the number of "in-progress" tikets
    return this.tickets.filter(ticket => ticket.status === "in-progress").length;
  }

  get closedCount(): number { //returns the number of "closed" tikets
    return this.tickets.filter(ticket => ticket.status === "closed").length;
  }

}

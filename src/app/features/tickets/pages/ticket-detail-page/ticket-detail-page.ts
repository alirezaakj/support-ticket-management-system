import { DatePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Ticket } from "../../models/ticket-model";
import { TicketService } from "../../services/ticket-service";

@Component({
  selector: "app-ticket-detail-page",
  standalone: true,
  imports: [DatePipe],
  templateUrl: "./ticket-detail-page.html",
  styleUrl: "./ticket-detail-page.css",
})
export class TicketDetailPage {
  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketService);

  ticket: Ticket | undefined = this.ticketService.getById(
    Number(this.route.snapshot.paramMap.get("id")),
  );
}
import { DatePipe, } from "@angular/common";
import { Component, inject } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Ticket, TicketPriority, TicketStatus } from "../../models/ticket-model";
import { TicketService } from "../../services/ticket-service";
import { FormControl, FormGroup , ReactiveFormsModule} from "@angular/forms";
import { UserRoleService } from "../../../auth/services/user-role-service";

@Component({
  selector: "app-ticket-detail-page",
  standalone: true,
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: "./ticket-detail-page.html",
  styleUrl: "./ticket-detail-page.css",
})
export class TicketDetailPage {
  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketService);
  userRoleService = inject(UserRoleService);

  ticket: Ticket | undefined = this.ticketService.getById(
    Number(this.route.snapshot.paramMap.get("id")),
  );
  saved = false;

  form = new FormGroup({
  status: new FormControl<TicketStatus>(this.ticket?.status ?? "open", {
    nonNullable: true,
  }),
  priority: new FormControl<TicketPriority>(this.ticket?.priority ?? "medium", {
    nonNullable: true,
  }),
});

 saveChanges(): void {
  if (!this.ticket) {
    return;
  }

  this.ticketService.updateTicket(this.ticket.id, this.form.getRawValue());
  this.saved = true;
}




}
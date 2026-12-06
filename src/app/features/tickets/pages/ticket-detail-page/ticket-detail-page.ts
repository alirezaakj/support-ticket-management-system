import { DatePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { AppUser, UserRoleService } from "../../../auth/services/user-role-service";
import { Ticket, TicketPriority, TicketStatus } from "../../models/ticket-model";
import { TicketService } from "../../services/ticket-service";

@Component({
  selector: "app-ticket-detail-page",
  standalone: true,
  imports: [DatePipe, RouterLink, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: "./ticket-detail-page.html",
  styleUrl: "./ticket-detail-page.css",
})
export class TicketDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly ticketService = inject(TicketService);
  readonly userService = inject(UserRoleService);

  ticket: Ticket | undefined;
  saved = false;
  messageSent = false;
  messageError = "";
  assignmentMessage = "";
  selectedSupportId = "";
  messageForm = new FormGroup({ text: new FormControl("", { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }) });
  form = new FormGroup({
    status: new FormControl<TicketStatus>("open", { nonNullable: true }),
    priority: new FormControl<TicketPriority>("medium", { nonNullable: true }),
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    const user = this.userService.currentUser;
    const role = this.userService.currentRole;
    if (user && role) {
      this.ticket = this.ticketService.getVisibleTickets(role, user.id).find(item => item.id === id);
    }
    if (this.ticket) {
      this.form.setValue({ status: this.ticket.status, priority: this.ticket.priority });
      this.selectedSupportId = this.ticket.assignedToUserId ?? "";
    }
  }

  get messages() {
    return this.ticket ? this.ticketService.getMessages(this.ticket.id) : [];
  }

  get supportAgents(): AppUser[] {
    return this.userService.supportAgents;
  }

  get canEditTicket(): boolean {
    return this.userService.currentRole === "support" && this.ticket?.assignedToUserId === this.userService.currentUser?.id;
  }

  get canReply(): boolean {
    if (!this.ticket || !this.userService.currentUser) {
      return false;
    }
    if (this.userService.currentRole === "support") {
      return this.canEditTicket;
    }
    return this.userService.currentRole === "employee" && this.ticket.createdByUserId === this.userService.currentUser.id && this.ticket.status === "waiting-for-user";
  }

  get statusLabel(): string {
    const status = this.ticket?.status;
    return status ? this.statusName(status) : "";
  }

  statusName(status: TicketStatus): string {
    return { open: "باز", "in-progress": "در حال رسیدگی", "waiting-for-user": "منتظر پاسخ کارمند", closed: "حل‌شده" }[status];
  }

  priorityName(priority: TicketPriority): string {
    return { low: "پایین", medium: "متوسط", high: "بالا" }[priority];
  }

  priorityIcon(priority: TicketPriority): string {
    return { low: "south", medium: "flag", high: "keyboard_double_arrow_up" }[priority];
  }

  assignedName(): string {
    return this.userService.getUserById(this.ticket?.assignedToUserId)?.fullName ?? "تخصیص‌نیافته";
  }

  saveChanges(): void {
    if (!this.ticket || !this.canEditTicket) {
      return;
    }
    this.ticketService.updateTicket(this.ticket.id, this.form.getRawValue());
    this.ticket = this.ticketService.getById(this.ticket.id);
    this.saved = true;
  }

  claimTicket(): void {
    const user = this.userService.currentUser;
    if (!this.ticket || this.userService.currentRole !== "support" || !user) {
      return;
    }
    const claimed = this.ticketService.claimTicket(this.ticket.id, user.id);
    this.assignmentMessage = claimed ? "درخواست به شما تخصیص یافت." : "این درخواست قبلاً توسط کارشناس دیگری دریافت شده است.";
    this.ticket = this.ticketService.getById(this.ticket.id);
    if (this.ticket) {
      this.form.setValue({ status: this.ticket.status, priority: this.ticket.priority });
    }
  }

  assignTicket(): void {
    if (!this.ticket || this.userService.currentRole !== "manager" || !this.selectedSupportId) {
      return;
    }
    this.ticket = this.ticketService.assignTicket(this.ticket.id, this.selectedSupportId);
    this.assignmentMessage = "درخواست به کارشناس انتخاب‌شده تخصیص یافت.";
    if (this.ticket) {
      this.form.setValue({ status: this.ticket.status, priority: this.ticket.priority });
    }
  }

  sendMessage(): void {
    this.messageError = "";
    this.messageSent = false;
    this.messageForm.markAllAsTouched();
    const user = this.userService.currentUser;
    if (!this.ticket || !user || !this.canReply || this.messageForm.invalid) {
      this.messageError = "ارسال پیام در وضعیت فعلی امکان‌پذیر نیست.";
      return;
    }
    const result = this.ticketService.addMessage(this.ticket.id, user, this.messageForm.controls.text.value);
    if (!result) {
      this.messageError = "پیام ارسال نشد. دسترسی یا وضعیت درخواست را بررسی کنید.";
      return;
    }
    this.ticket = this.ticketService.getById(this.ticket.id);
    this.messageForm.reset({ text: "" });
    this.messageSent = true;
    this.saved = false;
  }
}

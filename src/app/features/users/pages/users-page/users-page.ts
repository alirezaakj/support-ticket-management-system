import { Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { AppUser, UserRole, UserRoleService } from "../../../auth/services/user-role-service";
import { TicketService } from "../../../tickets/services/ticket-service";

@Component({
  selector: "app-users-page",
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: "./users-page.html",
  styleUrl: "./users-page.css",
})
export class UsersPage {
  readonly userService = inject(UserRoleService);
  private readonly ticketService = inject(TicketService);
  search = "";
  showForm = false;
  expandedUserId: string | null = null;
  errorMessage = "";
  successMessage = "";

  form = new FormGroup({
    fullName: new FormControl("", { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl("", { nonNullable: true, validators: [Validators.required, Validators.email] }),
    role: new FormControl<UserRole>("employee", { nonNullable: true, validators: [Validators.required] }),
  });

  get filteredUsers(): AppUser[] {
    const query = this.search.trim().toLowerCase();
    return this.userService.users
      .filter(user => !query || `${user.fullName} ${user.email} ${this.roleLabel(user.role)}`.toLowerCase().includes(query));
  }

  roleLabel(role: UserRole): string {
    return role === "manager" ? "مدیر" : role === "support" ? "کارشناس پشتیبانی" : "کارمند";
  }

  userTicketCount(user: AppUser): number {
    return this.ticketService.getAllTick().filter(ticket => user.role === "support" ? ticket.assignedToUserId === user.id : ticket.createdByUserId === user.id).length;
  }

  userOpenTicketCount(user: AppUser): number {
    return this.ticketService.getAllTick().filter(ticket =>
      (user.role === "support" ? ticket.assignedToUserId === user.id : ticket.createdByUserId === user.id) && ticket.status !== "closed",
    ).length;
  }

  addUser(): void {
    this.errorMessage = "";
    this.successMessage = "";
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }
    const input = this.form.getRawValue();
    if (this.userService.users.some(user => user.email.toLowerCase() === input.email.trim().toLowerCase())) {
      this.errorMessage = "این ایمیل قبلاً ثبت شده است.";
      return;
    }
    this.userService.addUser({ ...input, fullName: input.fullName.trim(), email: input.email.trim() });
    this.successMessage = `حساب اضافه شد. رمز اولیهٔ ورود: ${this.userService.initialPasswordForNewUsers}`;
    this.form.reset({ fullName: "", email: "", role: "employee" });
    this.showForm = false;
  }

  deleteUser(user: AppUser): void {
    if (user.role === "manager" || !window.confirm(`حساب «${user.fullName}» حذف شود؟`)) {
      return;
    }
    this.ticketService.unassignTicketsForUser(user.id);
    this.userService.deleteUser(user.id);
    this.successMessage = "حساب کاربری حذف شد. تیکت‌های بازِ تخصیص‌یافته آزاد شدند.";
  }
}

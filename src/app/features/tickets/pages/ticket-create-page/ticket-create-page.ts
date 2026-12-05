import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TicketPriority } from "../../models/ticket-model";
import {FormControl,FormGroup,ReactiveFormsModule,Validators,} from "@angular/forms";
import { TicketService } from '../../services/ticket-service';
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";



@Component({
  selector: 'app-ticket-create-page',
  imports: [ReactiveFormsModule, MatButtonModule,
    MatFormFieldModule, MatSelectModule, MatInputModule,
  ],
  templateUrl: './ticket-create-page.html',
  styleUrl: './ticket-create-page.css',
})
export class TicketCreatePage {
  formSubmitted = false; //کاربر فرم رو ارسال کرده یا نه
  private ticketService = inject(TicketService);
  private router = inject(Router);

  form = new FormGroup({
    title: new FormControl("", {
      nonNullable: true, // چک کنم فرم خالی نباشه
      validators: [Validators.required, Validators.minLength(5)],
    }),
    description: new FormControl("", {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)],
    }),
    requesterName: new FormControl("", {
      nonNullable: true,
      validators: [Validators.required],
    }),
    priority: new FormControl<TicketPriority>("medium", {
      nonNullable: true,
    }),
  });

  onSubmitForm(): void {  // تابعی که هنگام ارسال فرم اجرا میشه
    this.formSubmitted = true;
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

  const createdTicket = this.ticketService.createTicket(
    this.form.getRawValue(),
    
  );

  this.router.navigate(["/tickets", createdTicket.id]);
  }
  
}

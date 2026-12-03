import { Component } from '@angular/core';
import { TicketPriority } from "../../models/ticket-model";
import {FormControl,FormGroup,ReactiveFormsModule,Validators,} from "@angular/forms";


@Component({
  selector: 'app-ticket-create-page',
  imports: [ReactiveFormsModule],
  templateUrl: './ticket-create-page.html',
  styleUrl: './ticket-create-page.css',
})
export class TicketCreatePage {
  formSubmitted = false; //کاربر فرم رو ارسال کرده یا نه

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
  }

}

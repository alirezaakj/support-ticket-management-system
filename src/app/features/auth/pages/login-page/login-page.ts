import { Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { UserRoleService } from "../../services/user-role-service";

@Component({
  selector: "app-login-page",
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule],
  templateUrl: "./login-page.html",
  styleUrl: "./login-page.css",
})
export class LoginPage {
  private readonly users = inject(UserRoleService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  errorMessage = "";
  form = new FormGroup({
    email: new FormControl("", { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl("", { nonNullable: true, validators: [Validators.required] }),
  });

  submit(): void {
    this.errorMessage = "";
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }
    const { email, password } = this.form.getRawValue();
    if (!this.users.login(email, password)) {
      this.errorMessage = "ایمیل یا رمز عبور درست نیست.";
      return;
    }
    const requestedUrl = this.route.snapshot.queryParamMap.get("returnUrl");
    this.router.navigateByUrl(requestedUrl?.startsWith("/") ? requestedUrl : "/dashboard");
  }
}

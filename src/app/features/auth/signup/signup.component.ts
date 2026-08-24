import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-signup',
  standalone: false,
  template: `
    <div class="login-wrapper">
      <mat-card class="login-card">
        <mat-card-header><mat-card-title>Create Account</mat-card-title></mat-card-header>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>First Name</mat-label>
              <input matInput formControlName="firstName" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Last Name</mat-label>
              <input matInput formControlName="lastName" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Mobile</mat-label>
              <input matInput formControlName="mobile" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput formControlName="password" type="password" />
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit" class="full-width"
              [disabled]="form.invalid">Sign Up</button>
            <p class="signup-link">Already have an account? <a routerLink="/auth/login">Sign in</a></p>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
})
export class SignupComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }
  submit(): void {
    if (this.form.invalid) return;
    this.http.post(`${environment.apiGatewayUrl}/api/member/signup/individual`, this.form.value)
      .subscribe(() => this.router.navigate(['/auth/login']));
  }
}

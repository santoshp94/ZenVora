import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

type Step = 'request' | 'reset' | 'done';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  template: `
    <div class="login-wrapper">
      <mat-card class="login-card">
        <mat-card-header><mat-card-title>Reset Password</mat-card-title></mat-card-header>
        <mat-card-content>
          <form *ngIf="step === 'request'" [formGroup]="requestForm" (ngSubmit)="sendOtp()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email or Mobile</mat-label>
              <input matInput formControlName="identifier" />
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit" class="full-width"
              [disabled]="requestForm.invalid">Send OTP</button>
          </form>
          <form *ngIf="step === 'reset'" [formGroup]="resetForm" (ngSubmit)="resetPassword()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>OTP</mat-label>
              <input matInput formControlName="otp" />
            </mat-form-field>
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>New Password</mat-label>
              <input matInput formControlName="password" type="password" />
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit" class="full-width"
              [disabled]="resetForm.invalid">Reset Password</button>
          </form>
          <p *ngIf="step === 'done'">Password reset successful. <a routerLink="/auth/login">Sign in</a></p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
})
export class ForgotPasswordComponent {
  step: Step = 'request';
  requestForm: FormGroup;
  resetForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.requestForm = this.fb.group({ identifier: ['', Validators.required] });
    this.resetForm = this.fb.group({
      otp: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  sendOtp(): void {
    this.http.post(`${environment.apiGatewayUrl}/api/member/forgot-password`, this.requestForm.value)
      .subscribe(() => this.step = 'reset');
  }

  resetPassword(): void {
    this.http.post(`${environment.apiGatewayUrl}/api/member/reset-password`, this.resetForm.value)
      .subscribe(() => this.step = 'done');
  }
}

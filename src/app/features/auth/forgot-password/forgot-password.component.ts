import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { AppConfig } from '../../../app-config';

type Step = 'request' | 'reset' | 'done';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  template: `
    <div class="auth-wrapper aut-bg-img">
      <div class="auth-content text-center">
        <div class="mb-4">
          <img *ngIf="logoUrl" [src]="logoUrl" alt="logo" class="img-fluid" style="max-height:60px;" />
          <h3 *ngIf="!logoUrl" class="text-white f-w-400">{{ appName }}</h3>
        </div>
        <div class="card borderless">
          <div class="card-body">
            <h4 class="mb-3 f-w-400">Reset Password</h4>
            <div *ngIf="error" class="alert alert-danger text-left">{{ error }}</div>

            <!-- Step 1: Request OTP -->
            <form *ngIf="step === 'request'" [formGroup]="requestForm" (ngSubmit)="sendOtp()">
              <p class="text-muted mb-3">Enter your email or mobile to receive a reset OTP.</p>
              <div class="input-group mb-4">
                <input type="text" class="form-control" placeholder="Email or Mobile"
                  formControlName="identifier" />
              </div>
              <button class="btn btn-block btn-primary mb-3" [disabled]="requestForm.invalid || loading">
                <span *ngIf="loading" class="spinner-border spinner-border-sm mr-2"></span>
                {{ loading ? 'Sending...' : 'Send OTP' }}
              </button>
              <p class="mb-0 text-muted"><a routerLink="/auth/login" class="f-w-400">← Back to Sign In</a></p>
            </form>

            <!-- Step 2: Reset with OTP -->
            <form *ngIf="step === 'reset'" [formGroup]="resetForm" (ngSubmit)="resetPassword()">
              <p class="text-muted mb-3">Enter the OTP and your new password.</p>
              <div class="input-group mb-3">
                <input type="text" class="form-control text-center" placeholder="OTP"
                  formControlName="otp" maxlength="6" style="letter-spacing:8px;font-size:20px;" />
              </div>
              <div class="input-group mb-4">
                <input type="password" class="form-control" placeholder="New Password"
                  formControlName="password" />
              </div>
              <button class="btn btn-block btn-primary mb-3" [disabled]="resetForm.invalid || loading">
                <span *ngIf="loading" class="spinner-border spinner-border-sm mr-2"></span>
                {{ loading ? 'Resetting...' : 'Reset Password' }}
              </button>
            </form>

            <!-- Step 3: Done -->
            <div *ngIf="step === 'done'" class="text-center">
              <i class="feather icon-check-circle f-40 text-success mb-3 d-block"></i>
              <h5 class="mb-2">Password Reset Successful</h5>
              <p class="text-muted mb-3">You can now sign in with your new password.</p>
              <a routerLink="/auth/login" class="btn btn-primary">Sign In</a>
            </div>

          </div>
        </div>
      </div>
    </div>
  `,
})
export class ForgotPasswordComponent {
  step: Step = 'request';
  requestForm: FormGroup;
  resetForm: FormGroup;
  loading = false;
  error = '';
  logoUrl = AppConfig.config.logoUrl;
  appName = AppConfig.config.appName;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.requestForm = this.fb.group({ identifier: ['', Validators.required] });
    this.resetForm = this.fb.group({
      otp: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  sendOtp(): void {
    this.loading = true;
    this.error = '';
    this.http.post(`${environment.apiGatewayUrl}/api/member/forgot-password`, this.requestForm.value)
      .subscribe({
        next: () => { this.step = 'reset'; this.loading = false; },
        error: (e) => { this.error = e?.error?.message || 'Failed to send OTP.'; this.loading = false; },
      });
  }

  resetPassword(): void {
    this.loading = true;
    this.error = '';
    this.http.post(`${environment.apiGatewayUrl}/api/member/reset-password`, this.resetForm.value)
      .subscribe({
        next: () => { this.step = 'done'; this.loading = false; },
        error: (e) => { this.error = e?.error?.message || 'Reset failed.'; this.loading = false; },
      });
  }
}

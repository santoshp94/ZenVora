import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AppConfig } from '../../../app-config';

@Component({
  selector: 'app-signup',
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
            <h4 class="mb-3 f-w-400">Create Account</h4>
            <div *ngIf="error" class="alert alert-danger text-left">{{ error }}</div>
            <form [formGroup]="form" (ngSubmit)="submit()">
              <div class="row">
                <div class="col-6 pr-1">
                  <div class="input-group mb-3">
                    <input type="text" class="form-control" placeholder="First Name" formControlName="firstName" />
                  </div>
                </div>
                <div class="col-6 pl-1">
                  <div class="input-group mb-3">
                    <input type="text" class="form-control" placeholder="Last Name" formControlName="lastName" />
                  </div>
                </div>
              </div>
              <div class="input-group mb-3">
                <input type="email" class="form-control" placeholder="Email address" formControlName="email" />
              </div>
              <div class="input-group mb-3">
                <input type="tel" class="form-control" placeholder="Mobile number" formControlName="mobile" />
              </div>
              <div class="input-group mb-4">
                <input type="password" class="form-control" placeholder="Password" formControlName="password" />
              </div>
              <button class="btn btn-block btn-primary mb-3" [disabled]="form.invalid || loading">
                <span *ngIf="loading" class="spinner-border spinner-border-sm mr-2"></span>
                {{ loading ? 'Creating account...' : 'Sign Up' }}
              </button>
              <p class="mb-0 text-muted">Already have an account? <a routerLink="/auth/login" class="f-w-400">Sign in</a></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SignupComponent {
  form: FormGroup;
  loading = false;
  error = '';
  logoUrl = AppConfig.config.logoUrl;
  appName = AppConfig.config.appName;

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
    this.loading = true;
    this.error = '';
    this.http.post(`${environment.apiGatewayUrl}/api/member/signup/individual`, this.form.value)
      .subscribe({
        next: () => this.router.navigate(['/auth/login']),
        error: (e) => { this.error = e?.error?.message || 'Sign up failed.'; this.loading = false; },
      });
  }
}

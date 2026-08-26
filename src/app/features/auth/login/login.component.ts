import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { login, verifyOtp, selectContext } from '../../../store/auth/auth.actions';
import { selectAuthLoading, selectAuthError, selectLoginContexts } from '../../../store/auth/auth.selectors';
import { selectTheme } from '../../../store/tenant/tenant.store';
import { LoginContext } from '../../../core/models/app.models';
import { AppConfig } from '../../../app-config';

type LoginStep = 'credentials' | 'otp' | 'context';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: false,
})
export class LoginComponent implements OnInit {
  step: LoginStep = 'credentials';
  credentialsForm!: FormGroup;
  otpForm!: FormGroup;

  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  contexts$!: Observable<LoginContext[]>;

  logoUrl = AppConfig.config.logoUrl;
  appName = AppConfig.config.appName;

  constructor(private fb: FormBuilder, private store: Store) {}

  ngOnInit(): void {
    this.credentialsForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.minLength(4)]],
    });

    this.loading$ = this.store.select(selectAuthLoading);
    this.error$ = this.store.select(selectAuthError);
    this.contexts$ = this.store.select(selectLoginContexts);

    // Subscribe to theme for org branding
    this.store.select(selectTheme).subscribe(theme => {
      if (theme?.logoUrl) this.logoUrl = theme.logoUrl;
      if (theme?.organisationName) this.appName = theme.organisationName;
    });

    this.store.select(selectLoginContexts).subscribe(contexts => {
      if (contexts?.length > 1) this.step = 'context';
    });
  }

  submitCredentials(): void {
    if (this.credentialsForm.invalid) return;
    const { email, password } = this.credentialsForm.value;
    this.store.dispatch(login({ email, password }));
    this.step = 'otp';
  }

  submitOtp(): void {
    if (this.otpForm.invalid) return;
    this.store.dispatch(verifyOtp({ otp: this.otpForm.value.otp }));
  }

  chooseContext(applicationId: number): void {
    this.store.dispatch(selectContext({ applicationId }));
  }
}

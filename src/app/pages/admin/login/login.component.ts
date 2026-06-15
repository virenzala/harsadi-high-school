import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatIconModule],
  template: `
    <div class="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div class="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 shadow-xl space-y-8 animate-scale-up">
        
        <!-- Branding header in login card -->
        <div class="text-center space-y-2">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-primary-500 to-indigo-600 flex items-center justify-center text-white mx-auto shadow-md">
            <mat-icon class="!w-6 !h-6 !text-2xl">shield</mat-icon>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Admin Portal Access</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Please log in with your administrative credentials.
          </p>
        </div>

        <!-- Pre-filled info helper -->
        <div class="bg-primary-500/5 dark:bg-primary-500/10 border border-primary-500/20 rounded-2xl p-4 text-xs text-primary-750 dark:text-primary-300 space-y-1">
          <p class="font-bold flex items-center gap-1">
            <mat-icon class="!w-3.5 !h-3.5 !text-sm">info</mat-icon>
            <span>Demo credentials:</span>
          </p>
          <p>Email: <span class="font-mono font-bold">admin&#64;harshadi.edu</span></p>
          <p>Password: <span class="font-mono font-bold">admin123</span></p>
        </div>

        <!-- Error Panel -->
        <div *ngIf="errorMessage()" class="bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl p-4 text-xs font-semibold text-center animate-shake">
          {{ errorMessage() }}
        </div>

        <!-- Login Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-5">
          <!-- Email Input -->
          <mat-form-field appearance="outline" class="w-full">
            <mat-label>Email Address</mat-label>
            <input matInput type="email" formControlName="email" placeholder="admin@harshadi.edu">
            <mat-icon matSuffix>email</mat-icon>
            <mat-error *ngIf="loginForm.get('email')?.hasError('required')">Email is required</mat-error>
            <mat-error *ngIf="loginForm.get('email')?.hasError('email')">Invalid email address</mat-error>
          </mat-form-field>

          <!-- Password Input -->
          <mat-form-field appearance="outline" class="w-full">
            <mat-label>Password</mat-label>
            <input matInput [type]="showPassword() ? 'text' : 'password'" formControlName="password">
            <button mat-icon-button matSuffix type="button" (click)="showPassword.set(!showPassword())" [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showPassword()">
              <mat-icon>{{ showPassword() ? 'visibility' : 'visibility_off' }}</mat-icon>
            </button>
            <mat-error *ngIf="loginForm.get('password')?.hasError('required')">Password is required</mat-error>
          </mat-form-field>

          <button mat-flat-button color="primary" type="submit" [disabled]="loginForm.invalid || isLoggingIn()" class="w-full !py-6 !rounded-xl !shadow-md !font-bold">
            <span *ngIf="!isLoggingIn()">Sign In</span>
            <span *ngIf="isLoggingIn()">Signing In...</span>
          </button>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loginForm: FormGroup;
  showPassword = signal(false);
  isLoggingIn = signal(false);
  errorMessage = signal<string | null>(null);

  constructor() {
    this.loginForm = this.fb.group({
      email: ['admin@harshadi.edu', [Validators.required, Validators.email]],
      password: ['admin123', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoggingIn.set(true);
      this.errorMessage.set(null);
      const { email, password } = this.loginForm.value;

      this.authService.login(email, password).subscribe({
        next: () => {
          this.isLoggingIn.set(false);
          // Navigate to return URL or default admin
          const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/admin';
          this.router.navigateByUrl(returnUrl);
        },
        error: (err) => {
          this.isLoggingIn.set(false);
          this.errorMessage.set(err.message || 'Login failed. Please check credentials.');
        }
      });
    }
  }
}

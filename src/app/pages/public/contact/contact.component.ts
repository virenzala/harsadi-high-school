import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatIconModule, MatSnackBarModule],
  template: `
    <div class="py-12 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <!-- Header -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          {{ langService.translate('nav.contact') }}
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-400">
          Have questions or want to visit? Get in touch with us using the form or details below.
        </p>
      </div>

      <!-- Main Layout -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Contact Info & Map Mockup -->
        <div class="space-y-8">
          <div class="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-6">
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
              {{ langService.translate('contact.info') }}
            </h2>
            
            <div class="space-y-4">
              <!-- Address -->
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 flex items-center justify-center shrink-0">
                  <mat-icon>location_on</mat-icon>
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 dark:text-white">{{ langService.translate('contact.address') }}</h4>
                  <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    At & Post Velvad, Taluka Godhra,<br>Panchmahal, Gujarat, India - 389120
                  </p>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <mat-icon>phone</mat-icon>
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 dark:text-white">{{ langService.translate('contact.phone') }}</h4>
                  <p class="text-sm text-slate-500 dark:text-slate-400">
                    School Office: <a href="tel:+919876501234" class="hover:underline font-mono">+91 98765 01234</a><br>
                    Principal Cell: <a href="tel:+919876501234" class="hover:underline font-mono">+91 98765 01234</a>
                  </p>
                </div>
              </div>

              <!-- Email -->
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <mat-icon>email</mat-icon>
                </div>
                <div>
                  <h4 class="font-bold text-slate-900 dark:text-white">Email Address</h4>
                  <p class="text-sm text-slate-500 dark:text-slate-400">
                    Office Inquiry: <a href="mailto:info@harshadi.edu" class="hover:underline">info&#64;harshadi.edu</a><br>
                    Principal Desk: <a href="mailto:principal@harshadi.edu" class="hover:underline">principal&#64;harshadi.edu</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Styled SVG Map Mockup -->
          <div class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 class="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-1.5">
              <mat-icon class="text-red-500 !text-lg !w-4 !h-4">map</mat-icon>
              <span>Interactive Map (Velvad, Panchmahal)</span>
            </h3>
            
            <div class="w-full h-56 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center relative overflow-hidden">
              <!-- Grid Background -->
              <div class="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#60a5fa_1px,transparent_1px)]"></div>
              
              <!-- Draw some mockup roads and pin -->
              <svg viewBox="0 0 400 200" class="w-full h-full p-4 relative z-10 text-slate-300 dark:text-slate-800" stroke="currentColor" stroke-width="3" fill="none">
                <!-- Roads -->
                <path d="M 0 50 L 400 50" stroke-width="4"></path>
                <path d="M 0 160 L 400 120" stroke-width="4"></path>
                <path d="M 220 0 L 220 200" stroke-width="4"></path>
                <path d="M 80 0 L 140 200" stroke-dasharray="4,4"></path>

                <!-- Buildings/Labels -->
                <rect x="250" y="70" width="70" height="40" rx="5" fill="currentColor" stroke="none" class="text-slate-200 dark:text-slate-900"></rect>
                <text x="285" y="94" font-size="8" font-weight="bold" fill="#64748b" text-anchor="middle" stroke="none" class="dark:fill-slate-400">School Ground</text>

                <rect x="110" y="70" width="60" height="35" rx="5" fill="currentColor" stroke="none" class="text-slate-200 dark:text-slate-900"></rect>
                <text x="140" y="90" font-size="7" fill="#94a3b8" text-anchor="middle" stroke="none">Bus Stand</text>

                <!-- School Building Rect -->
                <rect x="235" y="20" width="100" height="25" rx="5" fill="#3b82f6" fill-opacity="0.1" stroke="#3b82f6" stroke-width="1.5"></rect>
                <text x="285" y="35" font-size="8" font-weight="black" fill="#2563eb" text-anchor="middle" stroke="none" class="dark:fill-blue-400">SHREE HARSHADI HIGH SCHOOL</text>
                
                <!-- Pin -->
                <g transform="translate(285, 30)">
                  <circle cx="0" cy="-10" r="12" fill="#ef4444" fill-opacity="0.2" stroke="none"></circle>
                  <circle cx="0" cy="-10" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"></circle>
                  <path d="M -5 -10 L 0 0 L 5 -10" fill="#ef4444" stroke="none"></path>
                </g>
              </svg>

              <!-- Zoom control simulation UI -->
              <div class="absolute right-3 bottom-3 flex flex-col gap-1 z-20">
                <button class="w-8 h-8 rounded bg-white dark:bg-slate-900 shadow border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs font-bold font-mono">+</button>
                <button class="w-8 h-8 rounded bg-white dark:bg-slate-900 shadow border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs font-bold font-mono">-</button>
              </div>
              <div class="absolute left-3 bottom-3 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded text-[9px] text-slate-500 font-mono border border-slate-200/50 dark:border-slate-700/50">
                Godhra-Halol Hwy Link
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div class="space-y-1">
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
              {{ langService.translate('contact.form') }}
            </h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              Submit your inquiry and we will get back to you within 24-48 hours.
            </p>
          </div>

          <form [formGroup]="contactForm" (ngSubmit)="sendMessage()" class="space-y-5">
            <!-- Name -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>{{ langService.translate('contact.name') }} *</mat-label>
              <input matInput formControlName="name" placeholder="e.g. your name">
              <mat-error *ngIf="contactForm.get('name')?.hasError('required')">Name is required</mat-error>
            </mat-form-field>

            <!-- Email -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>{{ langService.translate('contact.email') }} *</mat-label>
              <input matInput type="email" formControlName="email" placeholder="e.g. you@example.com">
              <mat-error *ngIf="contactForm.get('email')?.hasError('required')">Email is required</mat-error>
              <mat-error *ngIf="contactForm.get('email')?.hasError('email')">Invalid email address</mat-error>
            </mat-form-field>

            <!-- Subject -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>{{ langService.translate('contact.subject') }} *</mat-label>
              <input matInput formControlName="subject" placeholder="Subject of inquiry">
              <mat-error *ngIf="contactForm.get('subject')?.hasError('required')">Subject is required</mat-error>
            </mat-form-field>

            <!-- Message -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>{{ langService.translate('contact.message') }} *</mat-label>
              <textarea matInput formControlName="message" rows="4" placeholder="Write your message here..."></textarea>
              <mat-error *ngIf="contactForm.get('message')?.hasError('required')">Message is required</mat-error>
            </mat-form-field>

            <button mat-flat-button color="primary" type="submit" [disabled]="contactForm.invalid || isSending()" class="w-full !py-6 !rounded-xl !shadow-md">
              <span *ngIf="!isSending()">{{ langService.translate('btn.submit') }}</span>
              <span *ngIf="isSending()">{{ langService.translate('btn.loading') }}</span>
            </button>
          </form>
        </div>
      </section>

    </div>
  `
})
export class ContactComponent {
  langService = inject(LangService);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);

  contactForm: FormGroup;
  isSending = signal(false);

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  sendMessage() {
    if (this.contactForm.valid) {
      this.isSending.set(true);
      
      // Simulate API submit delay
      setTimeout(() => {
        this.isSending.set(false);
        this.snackBar.open(
          this.langService.translate('contact.success'),
          'Dismiss',
          { duration: 4000, panelClass: ['bg-emerald-600', 'text-white'] }
        );
        this.contactForm.reset();
      }, 800);
    }
  }
}

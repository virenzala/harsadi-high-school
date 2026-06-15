import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { LangService } from '../../../core/services/lang.service';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-admissions',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatSnackBarModule
  ],
  template: `
    <div class="py-12 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <!-- Header -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          {{ langService.translate('nav.admissions') }}
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-400">
          Admissions are now open for the Academic Year 2026-27. Follow the steps below to apply.
        </p>
      </div>

      <!-- Admission Guidelines Grid -->
      <section class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Process -->
        <div class="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-6">
          <h3 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <mat-icon class="text-primary-500">route</mat-icon>
            {{ langService.translate('admissions.process.title') }}
          </h3>
          <ol class="space-y-4 text-sm text-slate-600 dark:text-slate-400 list-decimal pl-4">
            <li>{{ langService.translate('admissions.process.step1') }}</li>
            <li>{{ langService.translate('admissions.process.step2') }}</li>
            <li>{{ langService.translate('admissions.process.step3') }}</li>
            <li>{{ langService.translate('admissions.process.step4') }}</li>
          </ol>
        </div>

        <!-- Eligibility -->
        <div class="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-6">
          <h3 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <mat-icon class="text-indigo-500">workspace_premium</mat-icon>
            {{ langService.translate('admissions.eligibility.title') }}
          </h3>
          <ul class="space-y-4 text-sm text-slate-600 dark:text-slate-400 list-disc pl-4">
            <li>{{ langService.translate('admissions.eligibility.secondary') }}</li>
            <li>{{ langService.translate('admissions.eligibility.higher') }}</li>
          </ul>
        </div>

        <!-- Documents -->
        <div class="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-6">
          <h3 class="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <mat-icon class="text-emerald-500">folder_open</mat-icon>
            {{ langService.translate('admissions.documents.title') }}
          </h3>
          <ul class="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li class="flex items-center gap-2">
              <mat-icon class="text-emerald-500 !text-sm !w-4 !h-4">check</mat-icon>
              <span>{{ langService.translate('admissions.documents.lc') }}</span>
            </li>
            <li class="flex items-center gap-2">
              <mat-icon class="text-emerald-500 !text-sm !w-4 !h-4">check</mat-icon>
              <span>{{ langService.translate('admissions.documents.marksheet') }}</span>
            </li>
            <li class="flex items-center gap-2">
              <mat-icon class="text-emerald-500 !text-sm !w-4 !h-4">check</mat-icon>
              <span>{{ langService.translate('admissions.documents.aadhaar') }}</span>
            </li>
            <li class="flex items-center gap-2">
              <mat-icon class="text-emerald-500 !text-sm !w-4 !h-4">check</mat-icon>
              <span>{{ langService.translate('admissions.documents.caste') }}</span>
            </li>
            <li class="flex items-center gap-2">
              <mat-icon class="text-emerald-500 !text-sm !w-4 !h-4">check</mat-icon>
              <span>{{ langService.translate('admissions.documents.photo') }}</span>
            </li>
          </ul>
        </div>
      </section>

      <!-- Online Admission Form Section -->
      <section class="max-w-4xl mx-auto bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-8 sm:p-12 shadow-xl">
        <div class="space-y-2 text-center mb-8">
          <h2 class="text-3xl font-bold text-slate-900 dark:text-white">
            {{ langService.translate('admissions.form.title') }}
          </h2>
          <p class="text-sm text-slate-500 dark:text-slate-400">
            Submit your application details below. Columns marked with * are mandatory.
          </p>
        </div>

        <form [formGroup]="admissionForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <!-- Student Name English -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Student Name (English) *</mat-label>
              <input matInput formControlName="studentName" placeholder="e.g. Rahul Patel">
              <mat-error *ngIf="admissionForm.get('studentName')?.hasError('required')">Name is required</mat-error>
            </mat-form-field>

            <!-- Student Name Gujarati -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>વિદ્યાર્થીનું નામ (ગુજરાતી) *</mat-label>
              <input matInput formControlName="studentNameGu" placeholder="દા.ત. રાહુલ પટેલ">
              <mat-error *ngIf="admissionForm.get('studentNameGu')?.hasError('required')">ગુજરાતી નામ જરૂરી છે</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <!-- Target Class -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Applying for Class *</mat-label>
              <mat-select formControlName="className">
                <mat-option value="9">Class 9 (ધોરણ ૯)</mat-option>
                <mat-option value="10">Class 10 (ધોરણ ૧૦)</mat-option>
                <mat-option value="11-Science">Class 11 Science (ધોરણ ૧૧ વિજ્ઞાન)</mat-option>
                <mat-option value="11-General">Class 11 General (ધોરણ ૧૧ સામાન્ય)</mat-option>
                <mat-option value="12-Science">Class 12 Science (ધોરણ ૧૨ વિજ્ઞાન)</mat-option>
                <mat-option value="12-General">Class 12 General (ધોરણ ૧૨ સામાન્ય)</mat-option>
              </mat-select>
              <mat-error *ngIf="admissionForm.get('className')?.hasError('required')">Class is required</mat-error>
            </mat-form-field>

            <!-- Gender -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Gender *</mat-label>
              <mat-select formControlName="gender">
                <mat-option value="Male">Male (કુમાર)</mat-option>
                <mat-option value="Female">Female (કન્યા)</mat-option>
                <mat-option value="Other">Other</mat-option>
              </mat-select>
              <mat-error *ngIf="admissionForm.get('gender')?.hasError('required')">Gender is required</mat-error>
            </mat-form-field>

            <!-- Date of Birth -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Date of Birth *</mat-label>
              <input matInput type="date" formControlName="dob">
              <mat-error *ngIf="admissionForm.get('dob')?.hasError('required')">Date of Birth is required</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <!-- Parent Name English -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Father's / Guardian Name (English) *</mat-label>
              <input matInput formControlName="parentName" placeholder="e.g. Rajeshbhai Patel">
              <mat-error *ngIf="admissionForm.get('parentName')?.hasError('required')">Parent name is required</mat-error>
            </mat-form-field>

            <!-- Parent Name Gujarati -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>વાલીનું નામ (ગુજરાતી) *</mat-label>
              <input matInput formControlName="parentNameGu" placeholder="દા.ત. રાજેશભાઈ પટેલ">
              <mat-error *ngIf="admissionForm.get('parentNameGu')?.hasError('required')">ગુજરાતી વાલી નામ જરૂરી છે</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <!-- Phone -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Mobile Number *</mat-label>
              <input matInput type="tel" formControlName="phone" placeholder="e.g. 9876543210">
              <mat-error *ngIf="admissionForm.get('phone')?.hasError('required')">Phone number is required</mat-error>
              <mat-error *ngIf="admissionForm.get('phone')?.hasError('pattern')">Invalid phone number (must be 10 digits)</mat-error>
            </mat-form-field>

            <!-- Email -->
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Email Address</mat-label>
              <input matInput type="email" formControlName="email" placeholder="e.g. parent@example.com">
              <mat-error *ngIf="admissionForm.get('email')?.hasError('email')">Invalid email address</mat-error>
            </mat-form-field>
          </div>

          <!-- Previous School & Score -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Previous School Attended</mat-label>
              <input matInput formControlName="previousSchool" placeholder="e.g. Primary School No 1">
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Previous Exam Percentage (%)</mat-label>
              <input matInput type="number" step="0.01" min="0" max="100" formControlName="percentage" placeholder="e.g. 84.5">
            </mat-form-field>
          </div>

          <!-- Address English -->
          <mat-form-field appearance="outline" class="w-full">
            <mat-label>Residential Address (English) *</mat-label>
            <textarea matInput formControlName="address" rows="3" placeholder="Street, Village, Taluka, Pin Code"></textarea>
            <mat-error *ngIf="admissionForm.get('address')?.hasError('required')">Address is required</mat-error>
          </mat-form-field>

          <!-- Address Gujarati -->
          <mat-form-field appearance="outline" class="w-full">
            <mat-label>સરનામું (ગુજરાતી) *</mat-label>
            <textarea matInput formControlName="addressGu" rows="3" placeholder="શેરી, ગામ, તાલુકો, પીન કોડ"></textarea>
            <mat-error *ngIf="admissionForm.get('addressGu')?.hasError('required')">સરનામું જરૂરી છે</mat-error>
          </mat-form-field>

          <div class="flex justify-end gap-4 pt-2">
            <button mat-stroked-button type="button" (click)="resetForm()" class="!px-6 !py-5 !rounded-xl">
              {{ langService.translate('btn.reset') }}
            </button>
            <button mat-flat-button color="primary" type="submit" [disabled]="admissionForm.invalid || isSubmitting()" class="!px-8 !py-5 !rounded-xl !shadow-md">
              <span *ngIf="!isSubmitting()">{{ langService.translate('btn.submit') }}</span>
              <span *ngIf="isSubmitting()">{{ langService.translate('btn.loading') }}</span>
            </button>
          </div>
        </form>
      </section>

    </div>
  `
})
export class AdmissionsComponent {
  langService = inject(LangService);
  private fb = inject(FormBuilder);
  private apiService = inject(ApiService);
  private snackBar = inject(MatSnackBar);

  admissionForm: FormGroup;
  isSubmitting = signal(false);

  constructor() {
    this.admissionForm = this.fb.group({
      studentName: ['', Validators.required],
      studentNameGu: ['', Validators.required],
      className: ['', Validators.required],
      gender: ['', Validators.required],
      dob: ['', Validators.required],
      parentName: ['', Validators.required],
      parentNameGu: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', Validators.email],
      previousSchool: [''],
      percentage: [null],
      address: ['', Validators.required],
      addressGu: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.admissionForm.valid) {
      this.isSubmitting.set(true);
      const data = {
        ...this.admissionForm.value,
        documentsUploaded: ['Marksheet', 'Aadhaar Card'],
        submittedDate: new Date().toISOString().split('T')[0],
        status: 'Pending'
      };

      this.apiService.createAdmission(data).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.snackBar.open(
            this.langService.translate('admissions.form.success'),
            'OK',
            { duration: 5000, panelClass: ['bg-emerald-600', 'text-white'] }
          );
          this.resetForm();
        },
        error: () => {
          this.isSubmitting.set(false);
          this.snackBar.open('An error occurred. Please try again.', 'Dismiss', { duration: 3000 });
        }
      });
    }
  }

  resetForm() {
    this.admissionForm.reset();
  }
}

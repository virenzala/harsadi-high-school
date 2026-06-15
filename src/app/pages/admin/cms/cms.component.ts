import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-cms',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatIconModule, MatSnackBarModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-6 animate-fade-in">
      
      <!-- Header -->
      <div>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">CMS & System Settings</h2>
        <p class="text-xs text-slate-500">Edit general content pages, update principal's welcome message, and manage systems.</p>
      </div>

      <!-- Settings Card -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
        
        <form [formGroup]="cmsForm" (ngSubmit)="saveCMS()" class="space-y-6">
          
          <!-- Principal messages -->
          <div class="space-y-4">
            <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
              Principal Message Desk
            </h3>
            <div class="grid grid-cols-1 gap-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Principal message (English) *</mat-label>
                <textarea matInput formControlName="principalMessage" rows="3"></textarea>
                <mat-error *ngIf="cmsForm.get('principalMessage')?.hasError('required')">Required</mat-error>
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>આચાર્યશ્રીનો સંદેશો (ગુજરાતી) *</mat-label>
                <textarea matInput formControlName="principalMessageGu" rows="3"></textarea>
                <mat-error *ngIf="cmsForm.get('principalMessageGu')?.hasError('required')">ગુજરાતી સંદેશો જરૂરી છે</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>प्राचार्य का संदेश (हिन्दी) *</mat-label>
                <textarea matInput formControlName="principalMessageHi" rows="3"></textarea>
                <mat-error *ngIf="cmsForm.get('principalMessageHi')?.hasError('required')">हिन्दी संदेश आवश्यक है</mat-error>
              </mat-form-field>
            </div>
          </div>

          <!-- Vision statements -->
          <div class="space-y-4">
            <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
              Vision Statement
            </h3>
            <div class="grid grid-cols-1 gap-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Vision statement (English) *</mat-label>
                <textarea matInput formControlName="vision" rows="2"></textarea>
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>દ્રષ્ટિકોણ / વિઝન (ગુજરાતી) *</mat-label>
                <textarea matInput formControlName="visionGu" rows="2"></textarea>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>दृष्टिकोण / विजन (हिन्दी) *</mat-label>
                <textarea matInput formControlName="visionHi" rows="2"></textarea>
              </mat-form-field>
            </div>
          </div>

          <!-- Mission statements -->
          <div class="space-y-4">
            <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
              Mission Statement
            </h3>
            <div class="grid grid-cols-1 gap-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Mission statement (English) *</mat-label>
                <textarea matInput formControlName="mission" rows="2"></textarea>
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>ધ્યેય / મિશન (ગુજરાતી) *</mat-label>
                <textarea matInput formControlName="missionGu" rows="2"></textarea>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>ध्येय / मिशन (हिन्दी) *</mat-label>
                <textarea matInput formControlName="missionHi" rows="2"></textarea>
              </mat-form-field>
            </div>
          </div>

          <!-- Admissions CTA alert banner -->
          <div class="space-y-4">
            <h3 class="text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
              Admissions Open Banner Announcement
            </h3>
            <div class="grid grid-cols-1 gap-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Admissions open notice (English) *</mat-label>
                <textarea matInput formControlName="admissionNotice" rows="1"></textarea>
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>પ્રવેશ સૂચના બેનર (ગુજરાતી) *</mat-label>
                <textarea matInput formControlName="admissionNoticeGu" rows="1"></textarea>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>प्रवेश सूचना बैनर (हिन्दी) *</mat-label>
                <textarea matInput formControlName="admissionNoticeHi" rows="1"></textarea>
              </mat-form-field>
            </div>
          </div>

          <!-- Submit changes -->
          <div class="flex justify-end gap-3 pt-2">
            <button mat-flat-button color="primary" type="submit" [disabled]="cmsForm.invalid" class="!px-8 !py-5 !rounded-xl !shadow-md">
              Save Content Configuration
            </button>
          </div>

        </form>
      </div>

    </div>
  `
})
export class CmsComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);

  cmsForm: FormGroup;

  constructor() {
    this.cmsForm = this.fb.group({
      principalMessage: ['', Validators.required],
      principalMessageGu: ['', Validators.required],
      principalMessageHi: ['', Validators.required],
      vision: ['', Validators.required],
      visionGu: ['', Validators.required],
      visionHi: ['', Validators.required],
      mission: ['', Validators.required],
      missionGu: ['', Validators.required],
      missionHi: ['', Validators.required],
      admissionNotice: ['', Validators.required],
      admissionNoticeGu: ['', Validators.required],
      admissionNoticeHi: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.apiService.getCMS().subscribe(data => {
      this.cmsForm.patchValue(data);
    });
  }

  saveCMS() {
    if (this.cmsForm.valid) {
      this.apiService.updateCMS(this.cmsForm.value).subscribe(() => {
        this.snackBar.open('CMS Content saved and updated successfully!', 'OK', { duration: 3000 });
      });
    }
  }
}

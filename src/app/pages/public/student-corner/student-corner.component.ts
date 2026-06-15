import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { LangService } from '../../../core/services/lang.service';
import { ApiService } from '../../../core/services/api.service';
import { StudentResult } from '../../../core/models';

@Component({
  selector: 'app-student-corner',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatTabsModule
  ],
  template: `
    <div class="py-12 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <!-- Header -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          {{ langService.translate('student.title') }}
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-400">
          Timetables, reference files, study materials, and direct links to check GSEB internal exam results.
        </p>
      </div>

      <!-- Material Tabs -->
      <mat-tab-group dynamicHeight class="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-8 shadow-lg border border-slate-100 dark:border-slate-800/80">
        
        <!-- Results Checker Portal Tab -->
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon class="mr-2">military_tech</mat-icon>
            <span>{{ langService.translate('student.results') }}</span>
          </ng-template>
          
          <div class="py-8 space-y-8 max-w-2xl mx-auto">
            <div class="text-center space-y-2">
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
                Online Marks Inquiry
              </h2>
              <p class="text-sm text-slate-500 dark:text-slate-400">
                {{ langService.translate('student.results.subtitle') }}
              </p>
            </div>

            <!-- Search Form -->
            <form [formGroup]="searchForm" (ngSubmit)="searchResult()" class="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <mat-form-field appearance="outline" class="w-full sm:w-80">
                <mat-label>{{ langService.translate('student.results.placeholder') }}</mat-label>
                <input matInput formControlName="rollNumber" placeholder="e.g. G10201">
                <mat-error *ngIf="searchForm.get('rollNumber')?.hasError('required')">Roll number is required</mat-error>
              </mat-form-field>
              <button mat-flat-button color="primary" type="submit" [disabled]="searchForm.invalid || isSearching()" class="!px-8 !py-6 !rounded-xl !h-14">
                <mat-icon>search</mat-icon>
                <span>{{ langService.translate('student.results.btn') }}</span>
              </button>
            </form>

            <!-- Error message -->
            <div *ngIf="searchError()" class="bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl p-4 text-center text-sm font-medium animate-shake">
              {{ langService.translate('student.results.error') }}
            </div>

            <!-- GSEB Marksheet Display -->
            <div id="print-area" *ngIf="activeResult()" class="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 animate-scale-up">
              <!-- Marksheet Header -->
              <div class="text-center pb-4 border-b-2 border-dashed border-slate-200 dark:border-slate-800 space-y-2">
                <h3 class="text-lg sm:text-xl font-black tracking-wide text-primary-600 dark:text-primary-400 uppercase">
                  {{ langService.translate('school.name') }}
                </h3>
                <p class="text-[10px] text-slate-400 font-mono">Affiliation: GSEB Board, Gandhinagar</p>
                <div class="inline-flex bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1 rounded text-xs font-bold tracking-wider font-mono">
                  {{ langService.currentLang() === 'gu' ? activeResult()?.examNameGu : activeResult()?.examName }}
                </div>
              </div>

              <!-- Student Details Grid -->
              <div class="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span class="text-slate-400 block mb-0.5">STUDENT NAME</span>
                  <span class="font-bold text-slate-800 dark:text-slate-100">{{ activeResult()?.studentName }}</span>
                </div>
                <div>
                  <span class="text-slate-400 block mb-0.5">SEAT / ROLL NUMBER</span>
                  <span class="font-bold text-slate-800 dark:text-slate-100 font-mono">{{ activeResult()?.rollNumber }}</span>
                </div>
                <div>
                  <span class="text-slate-400 block mb-0.5">CLASS / SECTION</span>
                  <span class="font-bold text-slate-800 dark:text-slate-100">Class {{ activeResult()?.className }}</span>
                </div>
                <div>
                  <span class="text-slate-400 block mb-0.5">ACADEMIC YEAR</span>
                  <span class="font-bold text-slate-800 dark:text-slate-100 font-mono">{{ activeResult()?.academicYear }}</span>
                </div>
              </div>

              <!-- Subject Marks Table -->
              <div class="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900">
                <table class="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr class="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-400 uppercase">
                      <th class="py-3 px-4">Subject Name</th>
                      <th class="py-3 px-4 text-center">Max Marks</th>
                      <th class="py-3 px-4 text-center">Obtained Marks</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50">
                    <tr *ngFor="let subject of activeResult()?.subjects" class="text-slate-700 dark:text-slate-300">
                      <td class="py-3 px-4 font-semibold">
                        {{ langService.currentLang() === 'gu' ? subject.subjectNameGu : subject.subjectName }}
                      </td>
                      <td class="py-3 px-4 text-center font-mono text-slate-400">{{ subject.maxMarks }}</td>
                      <td class="py-3 px-4 text-center font-bold font-mono" [class.text-red-500]="subject.obtainedMarks < 35">
                        {{ subject.obtainedMarks }}
                      </td>
                    </tr>
                    <!-- Totals row -->
                    <tr class="bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-800">
                      <td class="py-3 px-4 text-base">TOTAL MARKS</td>
                      <td class="py-3 px-4 text-center font-mono">{{ activeResult()?.totalMarks }}</td>
                      <td class="py-3 px-4 text-center font-mono text-lg text-primary-600 dark:text-primary-400">
                        {{ activeResult()?.obtainedTotal }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- mark summary footer -->
              <div class="grid grid-cols-3 gap-2 text-center bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl">
                <div>
                  <span class="text-[10px] text-slate-400 block uppercase">Percentage</span>
                  <span class="font-extrabold text-base text-slate-800 dark:text-slate-100 font-mono">{{ activeResult()?.percentage }}%</span>
                </div>
                <div>
                  <span class="text-[10px] text-slate-400 block uppercase">Grade</span>
                  <span class="font-extrabold text-base text-slate-800 dark:text-slate-100 font-mono">{{ activeResult()?.grade }}</span>
                </div>
                <div>
                  <span class="text-[10px] text-slate-400 block uppercase">Result Status</span>
                  <span class="font-extrabold text-base" [ngClass]="{
                    'text-emerald-500': activeResult()?.resultStatus === 'Pass',
                    'text-red-500': activeResult()?.resultStatus === 'Fail'
                  }">{{ activeResult()?.resultStatus }}</span>
                </div>
              </div>

              <!-- Actions (Print) -->
              <div class="flex justify-end gap-2 pt-2 print:hidden">
                <button mat-stroked-button (click)="printMarksheet()" class="!rounded-xl">
                  <mat-icon>print</mat-icon>
                  <span>Print Report</span>
                </button>
              </div>
            </div>
          </div>
        </mat-tab>

        <!-- Timetable Tab -->
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon class="mr-2">schedule</mat-icon>
            <span>{{ langService.translate('student.timetable') }}</span>
          </ng-template>

          <div class="py-6 space-y-6">
            <h3 class="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              Weekly Class Hours Schedule
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div *ngFor="let classTt of timetables" class="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/30 rounded-3xl p-6 space-y-4">
                <h4 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <mat-icon class="text-primary-500">groups</mat-icon>
                  {{ classTt.name }}
                </h4>
                <div class="space-y-3">
                  <div *ngFor="let slot of classTt.slots" class="flex justify-between items-center text-xs border-b border-slate-100 dark:border-slate-800/50 pb-2">
                    <span class="text-slate-500 dark:text-slate-400 font-semibold">{{ slot.time }}</span>
                    <span class="font-bold text-slate-900 dark:text-white text-right">{{ slot.subject }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </mat-tab>

        <!-- Reference materials tab -->
        <mat-tab>
          <ng-template mat-tab-label>
            <mat-icon class="mr-2">download_for_offline</mat-icon>
            <span>{{ langService.translate('student.materials') }}</span>
          </ng-template>

          <div class="py-6 space-y-6">
            <h3 class="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              Study Syllabus & Boards Sample Papers
            </h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div *ngFor="let material of materials" class="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/30 rounded-3xl p-5 flex justify-between items-center group hover:-translate-y-1 transition-transform">
                <div class="space-y-1 min-w-0">
                  <span class="text-[10px] font-bold text-indigo-500 font-mono uppercase block">{{ material.type }}</span>
                  <h4 class="text-sm font-bold text-slate-900 dark:text-white truncate pr-2">
                    {{ material.title }}
                  </h4>
                  <p class="text-xs text-slate-400 font-mono">{{ material.size }}</p>
                </div>
                <button mat-icon-button class="text-slate-400 group-hover:text-primary-500 transition-colors">
                  <mat-icon>cloud_download</mat-icon>
                </button>
              </div>
            </div>
          </div>
        </mat-tab>

      </mat-tab-group>

    </div>
  `
})
export class StudentCornerComponent {
  langService = inject(LangService);
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  searchForm: FormGroup;
  isSearching = signal(false);
  activeResult = signal<StudentResult | null>(null);
  searchError = signal(false);

  timetables = [
    {
      name: 'Class 10 (Secondary)',
      slots: [
        { time: '08:00 AM - 08:45 AM', subject: 'Mathematics (ગણિત)' },
        { time: '08:45 AM - 09:30 AM', subject: 'Science & Tech (વિજ્ઞાન)' },
        { time: '09:30 AM - 10:00 AM', subject: 'Recess (રીસેસ)' },
        { time: '10:00 AM - 10:45 AM', subject: 'Gujarati (ગુજરાતી)' },
        { time: '10:45 AM - 11:30 AM', subject: 'Social Science (સામાજિક વિજ્ઞાન)' },
        { time: '11:30 AM - 12:15 PM', subject: 'English (અંગ્રેજી)' }
      ]
    },
    {
      name: 'Class 12 Science',
      slots: [
        { time: '08:00 AM - 08:45 AM', subject: 'Physics (ભૌતિકશાસ્ત્ર)' },
        { time: '08:45 AM - 09:30 AM', subject: 'Chemistry (રસાયણશાસ્ત્ર)' },
        { time: '09:30 AM - 10:00 AM', subject: 'Recess (રીસેસ)' },
        { time: '10:00 AM - 10:45 AM', subject: 'Biology / Math (જીવવિજ્ઞાન/ગણિત)' },
        { time: '10:45 AM - 11:30 AM', subject: 'Computer (કોમ્પ્યુટર)' },
        { time: '11:30 AM - 12:15 PM', subject: 'English (અંગ્રેજી)' }
      ]
    }
  ];

  materials = [
    { title: 'Class 10 Science Chapter 1 Notes', type: 'PDF Notes', size: '2.4 MB' },
    { title: 'GSEB Class 12 Maths Board 2025 Paper', type: 'Question Paper', size: '1.8 MB' },
    { title: 'Gujarati Grammar Alankar Guide', type: 'Handout', size: '950 KB' },
    { title: 'Social Science Blueprint Class 10', type: 'Syllabus', size: '1.2 MB' },
    { title: 'Physics Chemistry Formula Sheet', type: 'Formula Sheet', size: '3.1 MB' },
    { title: 'Class 12 Commerce Account Board Sample', type: 'Question Paper', size: '2.0 MB' }
  ];

  constructor() {
    this.searchForm = this.fb.group({
      rollNumber: ['', Validators.required]
    });
  }

  searchResult() {
    if (this.searchForm.valid) {
      this.isSearching.set(true);
      this.searchError.set(false);
      this.activeResult.set(null);
      const rollNumber = this.searchForm.value.rollNumber.trim().toUpperCase();

      this.apiService.getResult(rollNumber).subscribe({
        next: (result) => {
          this.isSearching.set(false);
          this.activeResult.set(result);
        },
        error: () => {
          this.isSearching.set(false);
          this.searchError.set(true);
        }
      });
    }
  }

  printMarksheet() {
    const printContent = document.getElementById('print-area')?.innerHTML;
    const originalContent = document.body.innerHTML;

    if (printContent) {
      document.body.innerHTML = printContent;
      window.print();
      // Reload is required to restore page state after printing
      window.location.reload();
    }
  }
}

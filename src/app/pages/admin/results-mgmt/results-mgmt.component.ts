import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../../core/services/api.service';
import { StudentResult, SubjectMarks } from '../../../core/models';

@Component({
  selector: 'app-results-mgmt',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatSelectModule, MatFormFieldModule, MatIconModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Top Bar -->
      <div class="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Exam Results Management</h2>
          <p class="text-xs text-slate-500">Record marks, compile percentages, and issue terminal and annual report cards.</p>
        </div>
        <button mat-flat-button color="primary" (click)="openAddForm()" *ngIf="!showForm()" class="!px-6 !py-5 !rounded-xl !shadow">
          <mat-icon>add</mat-icon>
          <span>Issue Marks Record</span>
        </button>
      </div>

      <!-- Result Entry Form Panel -->
      <div *ngIf="showForm()" class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">
            {{ isEditing() ? 'Modify Student Marks Record' : 'Record Marks Entry Sheet' }}
          </h3>
          <button mat-icon-button (click)="closeForm()">
            <mat-icon>close</mat-icon>
          </button>
        </div>

        <form [formGroup]="resultForm" (ngSubmit)="saveResult()" class="space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Student Roll No *</mat-label>
              <input matInput formControlName="rollNumber" placeholder="e.g. G10201">
            </mat-form-field>
            
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Student Name *</mat-label>
              <input matInput formControlName="studentName" placeholder="Full name">
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Class *</mat-label>
              <mat-select formControlName="className">
                <mat-option value="9">Class 9</mat-option>
                <mat-option value="10">Class 10</mat-option>
                <mat-option value="11-Science">Class 11 Science</mat-option>
                <mat-option value="11-General">Class 11 General</mat-option>
                <mat-option value="12-Science">Class 12 Science</mat-option>
                <mat-option value="12-General">Class 12 General</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Exam Name *</mat-label>
              <mat-select formControlName="examName" (selectionChange)="updateExamGu($event.value)">
                <mat-option value="First Terminal">First Terminal</mat-option>
                <mat-option value="Second Terminal">Second Terminal</mat-option>
                <mat-option value="Annual Board">Annual Board</mat-option>
                <mat-option value="Weekly Test">Weekly Test</mat-option>
              </mat-select>
            </mat-form-field>
          </div>

          <!-- Subject Marks Dynamic Inputs Array -->
          <div class="space-y-4">
            <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">GSEB Subject Marks Roster</h4>
            <div class="border border-slate-200/50 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-3">
              
              <div formArrayName="subjects" class="space-y-3">
                <div *ngFor="let subject of subjectsFormArray.controls; let idx=index" [formGroupName]="idx" class="grid grid-cols-3 gap-4 items-center">
                  <span class="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {{ subject.get('subjectName')?.value }} ({{ subject.get('subjectNameGu')?.value }})
                  </span>
                  
                  <mat-form-field appearance="outline" class="w-full !mb-0 text-xs">
                    <mat-label>Max Marks</mat-label>
                    <input matInput type="number" formControlName="maxMarks" readonly>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="w-full !mb-0 text-xs">
                    <mat-label>Obtained Marks</mat-label>
                    <input matInput type="number" formControlName="obtainedMarks" min="0" max="100">
                  </mat-form-field>
                </div>
              </div>

            </div>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button mat-stroked-button type="button" (click)="closeForm()" class="!px-6 !py-5 !rounded-xl">Cancel</button>
            <button mat-flat-button color="primary" type="submit" [disabled]="resultForm.invalid" class="!px-8 !py-5 !rounded-xl !shadow-md">
              Save Marks Record
            </button>
          </div>
        </form>
      </div>

      <!-- Data Table List view -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm" *ngIf="!showForm()">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-150 dark:border-slate-800 text-slate-500 uppercase font-semibold">
                <th class="py-4 px-6">Roll No</th>
                <th class="py-4 px-6">Student Name</th>
                <th class="py-4 px-6">Exam Name</th>
                <th class="py-4 px-6">Score Detail</th>
                <th class="py-4 px-6 text-center">Status</th>
                <th class="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50 text-slate-700 dark:text-slate-300">
              <tr *ngFor="let res of results()" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                <td class="py-4 px-6 font-mono font-bold">{{ res.rollNumber }}</td>
                <td class="py-4 px-6">
                  <div class="font-bold text-slate-900 dark:text-white">{{ res.studentName }}</div>
                  <div class="text-[10px] text-slate-400">Class {{ res.className }}</div>
                </td>
                <td class="py-4 px-6">
                  <div class="font-medium text-slate-900 dark:text-white">{{ res.examName }}</div>
                  <div class="text-[10px] text-slate-400 font-mono">{{ res.academicYear }}</div>
                </td>
                <td class="py-4 px-6">
                  <div class="font-bold text-slate-900 dark:text-white font-mono">{{ res.obtainedTotal }}/{{ res.totalMarks }}</div>
                  <div class="text-[10px] text-slate-400 font-mono">{{ res.percentage }}% (Grade {{ res.grade }})</div>
                </td>
                <td class="py-4 px-6 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold" [ngClass]="{
                    'bg-emerald-500/10 text-emerald-500': res.resultStatus === 'Pass',
                    'bg-red-500/10 text-red-500': res.resultStatus === 'Fail'
                  }">{{ res.resultStatus }}</span>
                </td>
                <td class="py-4 px-6">
                  <div class="flex justify-center gap-1.5">
                    <button mat-icon-button color="primary" (click)="openEditForm(res)">
                      <mat-icon class="!text-sm">edit</mat-icon>
                    </button>
                    <button mat-icon-button color="warn" (click)="deleteResult(res.id)">
                      <mat-icon class="!text-sm">delete</mat-icon>
                    </button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="results().length === 0">
                <td colspan="6" class="py-8 text-center text-slate-400">No marksheet records exist.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `
})
export class ResultsMgmtComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  results = signal<StudentResult[]>([]);
  showForm = signal(false);
  isEditing = signal(false);
  editingId = signal<string | null>(null);

  resultForm: FormGroup;

  constructor() {
    this.resultForm = this.fb.group({
      rollNumber: ['', Validators.required],
      studentName: ['', Validators.required],
      className: ['10', Validators.required],
      examName: ['First Terminal', Validators.required],
      examNameGu: ['પ્રથમ સત્રાંત પરીક્ષા', Validators.required],
      academicYear: ['2025-26', Validators.required],
      subjects: this.fb.array([])
    });
  }

  get subjectsFormArray(): FormArray {
    return this.resultForm.get('subjects') as FormArray;
  }

  ngOnInit() {
    this.loadResults();
  }

  loadResults() {
    this.apiService.getResults().subscribe(data => this.results.set(data));
  }

  updateExamGu(exam: string) {
    const mappings: Record<string, string> = {
      'First Terminal': 'પ્રથમ સત્રાંત પરીક્ષા',
      'Second Terminal': 'દ્વિતીય સત્રાંત પરીક્ષા',
      'Annual Board': 'વાર્ષિક બોર્ડ પરીક્ષા',
      'Weekly Test': 'સાપ્તાહિક કસોટી'
    };
    this.resultForm.patchValue({ examNameGu: mappings[exam] || exam });
  }

  setupDefaultSubjects() {
    this.subjectsFormArray.clear();
    const defaults = [
      { subjectName: 'Gujarati', subjectNameGu: 'ગુજરાતી', maxMarks: 100, obtainedMarks: 80 },
      { subjectName: 'Social Science', subjectNameGu: 'સામાજિક વિજ્ઞાન', maxMarks: 100, obtainedMarks: 75 },
      { subjectName: 'Science', subjectNameGu: 'વિજ્ઞાન', maxMarks: 100, obtainedMarks: 85 },
      { subjectName: 'Mathematics', subjectNameGu: 'ગણિત', maxMarks: 100, obtainedMarks: 90 },
      { subjectName: 'English', subjectNameGu: 'અંગ્રેજી', maxMarks: 100, obtainedMarks: 70 },
      { subjectName: 'Sanskrit', subjectNameGu: 'સંસ્કૃત', maxMarks: 100, obtainedMarks: 80 }
    ];

    defaults.forEach(sub => {
      this.subjectsFormArray.push(this.fb.group({
        subjectName: [sub.subjectName, Validators.required],
        subjectNameGu: [sub.subjectNameGu, Validators.required],
        maxMarks: [sub.maxMarks, Validators.required],
        obtainedMarks: [sub.obtainedMarks, [Validators.required, Validators.min(0), Validators.max(100)]]
      }));
    });
  }

  openAddForm() {
    this.resultForm.reset({
      className: '10',
      examName: 'First Terminal',
      examNameGu: 'પ્રથમ સત્રાંત પરીક્ષા',
      academicYear: '2025-26'
    });
    this.setupDefaultSubjects();
    this.isEditing.set(false);
    this.editingId.set(null);
    this.showForm.set(true);
  }

  openEditForm(result: StudentResult) {
    this.resultForm.patchValue(result);
    this.subjectsFormArray.clear();
    result.subjects.forEach(sub => {
      this.subjectsFormArray.push(this.fb.group({
        subjectName: [sub.subjectName, Validators.required],
        subjectNameGu: [sub.subjectNameGu, Validators.required],
        maxMarks: [sub.maxMarks, Validators.required],
        obtainedMarks: [sub.obtainedMarks, [Validators.required, Validators.min(0), Validators.max(100)]]
      }));
    });
    this.isEditing.set(true);
    this.editingId.set(result.id);
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
    this.isEditing.set(false);
    this.editingId.set(null);
  }

  saveResult() {
    if (this.resultForm.valid) {
      const formValue = this.resultForm.value;
      const subjects: SubjectMarks[] = formValue.subjects;
      
      // Compute Totals
      const totalMarks = subjects.reduce((acc, curr) => acc + curr.maxMarks, 0);
      const obtainedTotal = subjects.reduce((acc, curr) => acc + curr.obtainedMarks, 0);
      const percentage = parseFloat(((obtainedTotal / totalMarks) * 100).toFixed(2));

      // Compute grade
      let grade = 'F';
      if (percentage >= 90) grade = 'A1';
      else if (percentage >= 80) grade = 'A';
      else if (percentage >= 70) grade = 'B';
      else if (percentage >= 60) grade = 'C';
      else if (percentage >= 35) grade = 'D';

      const passStatus = subjects.every(s => s.obtainedMarks >= 35) ? 'Pass' : 'Fail';

      const payload = {
        ...formValue,
        totalMarks,
        obtainedTotal,
        percentage,
        grade,
        resultStatus: passStatus,
        publishedDate: new Date().toISOString().split('T')[0],
        studentId: formValue.rollNumber // Map roll to studentId for checkups
      };

      if (this.isEditing()) {
        const id = this.editingId()!;
        this.apiService.updateResult(id, payload).subscribe(() => {
          this.loadResults();
          this.closeForm();
        });
      } else {
        this.apiService.createResult(payload).subscribe(() => {
          this.loadResults();
          this.closeForm();
        });
      }
    }
  }

  deleteResult(id: string) {
    if (confirm('Are you sure you want to delete this marksheet record?')) {
      this.apiService.deleteResult(id).subscribe(() => {
        this.loadResults();
      });
    }
  }
}

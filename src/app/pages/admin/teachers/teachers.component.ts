import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../../core/services/api.service';
import { Teacher } from '../../../core/models';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatSelectModule, MatFormFieldModule, MatIconModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Top Bar -->
      <div class="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Faculty Directory</h2>
          <p class="text-xs text-slate-500">Manage school teacher profiles, qualifications, and department rosters.</p>
        </div>
        <button mat-flat-button color="primary" (click)="openAddForm()" *ngIf="!showForm()" class="!px-6 !py-5 !rounded-xl !shadow">
          <mat-icon>person_add</mat-icon>
          <span>Add Teacher</span>
        </button>
      </div>

      <!-- Add/Edit Form Panel -->
      <div *ngIf="showForm()" class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">
            {{ isEditing() ? 'Modify Teacher Details' : 'Register New Faculty Member' }}
          </h3>
          <button mat-icon-button (click)="closeForm()">
            <mat-icon>close</mat-icon>
          </button>
        </div>

        <form [formGroup]="teacherForm" (ngSubmit)="saveTeacher()" class="space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Teacher Name (English) *</mat-label>
              <input matInput formControlName="name" placeholder="e.g. Harish Pandya">
              <mat-error *ngIf="teacherForm.get('name')?.hasError('required')">Name is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>શિક્ષકનું નામ (ગુજરાતી) *</mat-label>
              <input matInput formControlName="nameGu" placeholder="દા.ત. હરીશ પંડ્યા">
              <mat-error *ngIf="teacherForm.get('nameGu')?.hasError('required')">Gujarati name is required</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Designation (English) *</mat-label>
              <input matInput formControlName="designation" placeholder="e.g. Science Teacher">
              <mat-error *ngIf="teacherForm.get('designation')?.hasError('required')">Designation is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>હોદ્દો (ગુજરાતી) *</mat-label>
              <input matInput formControlName="designationGu" placeholder="દા.ત. વિજ્ઞાન શિક્ષક">
              <mat-error *ngIf="teacherForm.get('designationGu')?.hasError('required')">Gujarati designation is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Experience (Years) *</mat-label>
              <input matInput type="number" formControlName="experienceYears">
              <mat-error *ngIf="teacherForm.get('experienceYears')?.hasError('required')">Experience is required</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Qualification (English) *</mat-label>
              <input matInput formControlName="qualification" placeholder="e.g. M.Sc., B.Ed.">
              <mat-error *ngIf="teacherForm.get('qualification')?.hasError('required')">Qualification is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>લાયકાત (ગુજરાતી) *</mat-label>
              <input matInput formControlName="qualificationGu" placeholder="દા.ત. એમ.એસસી., બી.એડ.">
              <mat-error *ngIf="teacherForm.get('qualificationGu')?.hasError('required')">Gujarati qualification is required</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Department *</mat-label>
              <mat-select formControlName="department" (selectionChange)="updateDeptGu($event.value)">
                <mat-option value="Languages">Languages</mat-option>
                <mat-option value="Science & Mathematics">Science & Mathematics</mat-option>
                <mat-option value="Social Sciences">Social Sciences</mat-option>
                <mat-option value="Physical Education">Physical Education</mat-option>
                <mat-option value="Administration">Administration</mat-option>
              </mat-select>
              <mat-error *ngIf="teacherForm.get('department')?.hasError('required')">Department is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Phone Number *</mat-label>
              <input matInput formControlName="phone">
              <mat-error *ngIf="teacherForm.get('phone')?.hasError('required')">Phone is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Email Address *</mat-label>
              <input matInput type="email" formControlName="email">
              <mat-error *ngIf="teacherForm.get('email')?.hasError('required')">Email is required</mat-error>
              <mat-error *ngIf="teacherForm.get('email')?.hasError('email')">Invalid email</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Join Date *</mat-label>
              <input matInput type="date" formControlName="joinDate">
            </mat-form-field>
            
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Status *</mat-label>
              <mat-select formControlName="status">
                <mat-option value="Active">Active</mat-option>
                <mat-option value="Inactive">Inactive</mat-option>
              </mat-select>
            </mat-form-field>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button mat-stroked-button type="button" (click)="closeForm()" class="!px-6 !py-5 !rounded-xl">Cancel</button>
            <button mat-flat-button color="primary" type="submit" [disabled]="teacherForm.invalid" class="!px-8 !py-5 !rounded-xl !shadow-md">
              Save Teacher
            </button>
          </div>
        </form>
      </div>

      <!-- Data Table -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm" *ngIf="!showForm()">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-150 dark:border-slate-800 text-slate-500 uppercase font-semibold">
                <th class="py-4 px-6">Teacher Name</th>
                <th class="py-4 px-6">Department</th>
                <th class="py-4 px-6">Qualifications</th>
                <th class="py-4 px-6">Contact</th>
                <th class="py-4 px-6 text-center">Status</th>
                <th class="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50 text-slate-700 dark:text-slate-300">
              <tr *ngFor="let teacher of teachers()" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                <td class="py-4 px-6">
                  <div class="font-bold text-slate-900 dark:text-white">{{ teacher.name }}</div>
                  <div class="text-[10px] text-slate-400 font-mono">{{ teacher.designation }}</div>
                </td>
                <td class="py-4 px-6">
                  <span class="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary-500/10 text-primary-600">
                    {{ teacher.department }}
                  </span>
                </td>
                <td class="py-4 px-6 font-medium">{{ teacher.qualification }}</td>
                <td class="py-4 px-6 font-mono text-slate-500">
                  <div>{{ teacher.phone }}</div>
                  <div class="text-[10px] text-slate-400">{{ teacher.email }}</div>
                </td>
                <td class="py-4 px-6 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold" [ngClass]="{
                    'bg-emerald-500/10 text-emerald-500': teacher.status === 'Active',
                    'bg-slate-100 dark:bg-slate-800 text-slate-500': teacher.status === 'Inactive'
                  }">{{ teacher.status }}</span>
                </td>
                <td class="py-4 px-6">
                  <div class="flex justify-center gap-1.5">
                    <button mat-icon-button color="primary" (click)="openEditForm(teacher)">
                      <mat-icon class="!text-sm">edit</mat-icon>
                    </button>
                    <button mat-icon-button color="warn" (click)="deleteTeacher(teacher.id)">
                      <mat-icon class="!text-sm">delete</mat-icon>
                    </button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="teachers().length === 0">
                <td colspan="6" class="py-8 text-center text-slate-400">No teachers found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `
})
export class TeachersComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  teachers = signal<Teacher[]>([]);
  showForm = signal(false);
  isEditing = signal(false);
  editingId = signal<string | null>(null);

  teacherForm: FormGroup;

  constructor() {
    this.teacherForm = this.fb.group({
      name: ['', Validators.required],
      nameGu: ['', Validators.required],
      qualification: ['', Validators.required],
      qualificationGu: ['', Validators.required],
      department: ['Science & Mathematics', Validators.required],
      departmentGu: ['વિજ્ઞાન અને ગણિત', Validators.required],
      designation: ['', Validators.required],
      designationGu: ['', Validators.required],
      experienceYears: [2, Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      joinDate: ['', Validators.required],
      status: ['Active', Validators.required]
    });
  }

  ngOnInit() {
    this.loadTeachers();
  }

  loadTeachers() {
    this.apiService.getTeachers().subscribe(data => this.teachers.set(data));
  }

  updateDeptGu(dept: string) {
    const mappings: Record<string, string> = {
      'Languages': 'ભાષાઓ',
      'Science & Mathematics': 'વિજ્ઞાન અને ગણિત',
      'Social Sciences': 'સામાજિક વિજ્ઞાન',
      'Physical Education': 'શારીરિક શિક્ષણ',
      'Administration': 'વહીવટી વિભાગ'
    };
    this.teacherForm.patchValue({ departmentGu: mappings[dept] || dept });
  }

  openAddForm() {
    this.teacherForm.reset({
      department: 'Science & Mathematics',
      departmentGu: 'વિજ્ઞાન અને ગણિત',
      status: 'Active',
      experienceYears: 2
    });
    this.isEditing.set(false);
    this.editingId.set(null);
    this.showForm.set(true);
  }

  openEditForm(teacher: Teacher) {
    this.teacherForm.patchValue(teacher);
    this.isEditing.set(true);
    this.editingId.set(teacher.id);
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
    this.isEditing.set(false);
    this.editingId.set(null);
  }

  saveTeacher() {
    if (this.teacherForm.valid) {
      const formValue = this.teacherForm.value;
      if (this.isEditing()) {
        const id = this.editingId()!;
        this.apiService.updateTeacher(id, formValue).subscribe(() => {
          this.loadTeachers();
          this.closeForm();
        });
      } else {
        this.apiService.createTeacher(formValue).subscribe(() => {
          this.loadTeachers();
          this.closeForm();
        });
      }
    }
  }

  deleteTeacher(id: string) {
    if (confirm('Are you sure you want to delete this teacher profile?')) {
      this.apiService.deleteTeacher(id).subscribe(() => {
        this.loadTeachers();
      });
    }
  }
}

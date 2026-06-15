import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../../core/services/api.service';
import { Student } from '../../../core/models';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatSelectModule, MatFormFieldModule, MatIconModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Top Bar -->
      <div class="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Student Directory</h2>
          <p class="text-xs text-slate-500">Manage all registered students and enrollment profiles.</p>
        </div>
        <button mat-flat-button color="primary" (click)="openAddForm()" *ngIf="!showForm()" class="!px-6 !py-5 !rounded-xl !shadow">
          <mat-icon>person_add</mat-icon>
          <span>Add Student</span>
        </button>
      </div>

      <!-- Search Filter bar -->
      <div class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-4 flex gap-4 items-center shadow-sm" *ngIf="!showForm()">
        <mat-form-field appearance="outline" class="w-full sm:w-80 !mb-0">
          <mat-label>Search by name, roll, class...</mat-label>
          <input matInput (input)="onSearch($event)" placeholder="Search...">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
      </div>

      <!-- Add/Edit Form Panel -->
      <div *ngIf="showForm()" class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">
            {{ isEditing() ? 'Modify Student Details' : 'Register New Student' }}
          </h3>
          <button mat-icon-button (click)="closeForm()">
            <mat-icon>close</mat-icon>
          </button>
        </div>

        <form [formGroup]="studentForm" (ngSubmit)="saveStudent()" class="space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Student Name (English) *</mat-label>
              <input matInput formControlName="name" placeholder="e.g. Aarav Patel">
              <mat-error *ngIf="studentForm.get('name')?.hasError('required')">Name is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>વિદ્યાર્થીનું નામ (ગુજરાતી) *</mat-label>
              <input matInput formControlName="nameGu" placeholder="દા.ત. આરવ પટેલ">
              <mat-error *ngIf="studentForm.get('nameGu')?.hasError('required')">Gujarati name is required</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Roll Number *</mat-label>
              <input matInput formControlName="rollNumber" placeholder="e.g. G10201">
              <mat-error *ngIf="studentForm.get('rollNumber')?.hasError('required')">Roll number is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Class Name *</mat-label>
              <mat-select formControlName="className">
                <mat-option value="9">Class 9</mat-option>
                <mat-option value="10">Class 10</mat-option>
                <mat-option value="11-Science">Class 11 Science</mat-option>
                <mat-option value="11-General">Class 11 General</mat-option>
                <mat-option value="12-Science">Class 12 Science</mat-option>
                <mat-option value="12-General">Class 12 General</mat-option>
              </mat-select>
              <mat-error *ngIf="studentForm.get('className')?.hasError('required')">Class is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Section *</mat-label>
              <input matInput formControlName="section" placeholder="e.g. A">
              <mat-error *ngIf="studentForm.get('section')?.hasError('required')">Section is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Gender *</mat-label>
              <mat-select formControlName="gender">
                <mat-option value="Male">Male</mat-option>
                <mat-option value="Female">Female</mat-option>
                <mat-option value="Other">Other</mat-option>
              </mat-select>
              <mat-error *ngIf="studentForm.get('gender')?.hasError('required')">Gender is required</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Parent/Guardian Name *</mat-label>
              <input matInput formControlName="parentName" placeholder="Father's name">
              <mat-error *ngIf="studentForm.get('parentName')?.hasError('required')">Parent name is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>વાલીનું નામ (ગુજરાતી) *</mat-label>
              <input matInput formControlName="parentNameGu" placeholder="વાલીનું નામ">
              <mat-error *ngIf="studentForm.get('parentNameGu')?.hasError('required')">Gujarati parent name is required</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Date of Birth *</mat-label>
              <input matInput type="date" formControlName="dob">
              <mat-error *ngIf="studentForm.get('dob')?.hasError('required')">DOB is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Phone Number *</mat-label>
              <input matInput formControlName="phone" placeholder="10 digit number">
              <mat-error *ngIf="studentForm.get('phone')?.hasError('required')">Phone is required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Status *</mat-label>
              <mat-select formControlName="status">
                <mat-option value="Active">Active</mat-option>
                <mat-option value="Inactive">Inactive</mat-option>
              </mat-select>
              <mat-error *ngIf="studentForm.get('status')?.hasError('required')">Status is required</mat-error>
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Address (English) *</mat-label>
              <input matInput formControlName="address">
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>સરનામું (ગુજરાતી) *</mat-label>
              <input matInput formControlName="addressGu">
            </mat-form-field>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button mat-stroked-button type="button" (click)="closeForm()" class="!px-6 !py-5 !rounded-xl">Cancel</button>
            <button mat-flat-button color="primary" type="submit" [disabled]="studentForm.invalid" class="!px-8 !py-5 !rounded-xl !shadow-md">
              Save Student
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
                <th class="py-4 px-6">Roll No</th>
                <th class="py-4 px-6">Student Name</th>
                <th class="py-4 px-6">Class</th>
                <th class="py-4 px-6">Parent Info</th>
                <th class="py-4 px-6 text-center">Status</th>
                <th class="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50 text-slate-700 dark:text-slate-300">
              <tr *ngFor="let student of filteredStudents()" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                <td class="py-4 px-6 font-mono font-bold">{{ student.rollNumber }}</td>
                <td class="py-4 px-6">
                  <div class="font-bold text-slate-900 dark:text-white">{{ student.name }}</div>
                  <div class="text-[10px] text-slate-400 font-medium">{{ student.nameGu }}</div>
                </td>
                <td class="py-4 px-6">
                  <div class="font-bold text-slate-900 dark:text-white">Class {{ student.className }}</div>
                  <div class="text-[10px] text-slate-400 font-mono">Sec {{ student.section }}</div>
                </td>
                <td class="py-4 px-6">
                  <div>{{ student.parentName }}</div>
                  <div class="text-[10px] text-slate-450 font-mono">{{ student.phone }}</div>
                </td>
                <td class="py-4 px-6 text-center">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold" [ngClass]="{
                    'bg-emerald-500/10 text-emerald-500': student.status === 'Active',
                    'bg-slate-100 dark:bg-slate-800 text-slate-500': student.status === 'Inactive'
                  }">{{ student.status }}</span>
                </td>
                <td class="py-4 px-6">
                  <div class="flex justify-center gap-1.5">
                    <button mat-icon-button color="primary" (click)="openEditForm(student)">
                      <mat-icon class="!text-sm">edit</mat-icon>
                    </button>
                    <button mat-icon-button color="warn" (click)="deleteStudent(student.id)">
                      <mat-icon class="!text-sm">delete</mat-icon>
                    </button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="filteredStudents().length === 0">
                <td colspan="6" class="py-8 text-center text-slate-400">No students registered or found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `
})
export class StudentsComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  students = signal<Student[]>([]);
  searchQuery = signal<string>('');
  showForm = signal(false);
  isEditing = signal(false);
  editingId = signal<string | null>(null);

  studentForm: FormGroup;

  constructor() {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      nameGu: ['', Validators.required],
      rollNumber: ['', Validators.required],
      className: ['', Validators.required],
      section: ['A', Validators.required],
      gender: ['Male', Validators.required],
      dob: ['', Validators.required],
      parentName: ['', Validators.required],
      parentNameGu: ['', Validators.required],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      addressGu: ['', Validators.required],
      status: ['Active', Validators.required]
    });
  }

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.apiService.getStudents().subscribe(data => this.students.set(data));
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value.toLowerCase().trim());
  }

  filteredStudents() {
    const list = this.students();
    const query = this.searchQuery();
    if (!query) return list;

    return list.filter(s => 
      s.name.toLowerCase().includes(query) || 
      s.nameGu.toLowerCase().includes(query) || 
      s.rollNumber.toLowerCase().includes(query) ||
      s.className.toLowerCase().includes(query)
    );
  }

  openAddForm() {
    this.studentForm.reset({
      section: 'A',
      gender: 'Male',
      status: 'Active'
    });
    this.isEditing.set(false);
    this.editingId.set(null);
    this.showForm.set(true);
  }

  openEditForm(student: Student) {
    this.studentForm.patchValue(student);
    this.isEditing.set(true);
    this.editingId.set(student.id);
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
    this.isEditing.set(false);
    this.editingId.set(null);
  }

  saveStudent() {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;
      if (this.isEditing()) {
        const id = this.editingId()!;
        this.apiService.updateStudent(id, formValue).subscribe(() => {
          this.loadStudents();
          this.closeForm();
        });
      } else {
        const data = {
          ...formValue,
          admissionDate: new Date().toISOString().split('T')[0]
        };
        this.apiService.createStudent(data).subscribe(() => {
          this.loadStudents();
          this.closeForm();
        });
      }
    }
  }

  deleteStudent(id: string) {
    if (confirm('Are you sure you want to delete this student record?')) {
      this.apiService.deleteStudent(id).subscribe(() => {
        this.loadStudents();
      });
    }
  }
}

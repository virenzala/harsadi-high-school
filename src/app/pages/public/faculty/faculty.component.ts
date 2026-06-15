import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { LangService } from '../../../core/services/lang.service';
import { ApiService } from '../../../core/services/api.service';
import { Teacher } from '../../../core/models';

@Component({
  selector: 'app-faculty',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="py-12 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <!-- Header -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          {{ langService.translate('faculty.title') }}
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-400">
          {{ langService.translate('faculty.subtitle') }}
        </p>
      </div>

      <!-- Department groupings -->
      <div class="space-y-12">
        <div *ngFor="let dept of departments" class="space-y-6">
          <h2 class="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <span class="w-2 h-7 bg-primary-500 rounded-full"></span>
            {{ langService.currentLang() === 'gu' ? dept.nameGu : dept.name }}
          </h2>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let teacher of getTeachersByDept(dept.name)" class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all duration-300">
              <div class="space-y-4">
                <!-- Avatar placeholder or image -->
                <div class="flex items-center gap-4">
                  <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary-500/10 to-indigo-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center font-bold text-2xl border border-primary-100 dark:border-primary-950/20 shadow-inner">
                    {{ getInitials(teacher.name) }}
                  </div>
                  <div>
                    <h3 class="text-lg font-bold text-slate-900 dark:text-white">
                      {{ langService.currentLang() === 'gu' ? teacher.nameGu : teacher.name }}
                    </h3>
                    <p class="text-xs text-primary-500 dark:text-primary-400 font-medium">
                      {{ langService.currentLang() === 'gu' ? teacher.designationGu : teacher.designation }}
                    </p>
                  </div>
                </div>

                <!-- Bio details -->
                <ul class="space-y-2 text-xs text-slate-500 dark:text-slate-400">
                  <li class="flex items-start gap-1">
                    <mat-icon class="!text-sm !w-4 !h-4 text-slate-400 mt-0.5">school</mat-icon>
                    <span>
                      <strong class="text-slate-700 dark:text-slate-300">Qualification: </strong>
                      {{ langService.currentLang() === 'gu' ? teacher.qualificationGu : teacher.qualification }}
                    </span>
                  </li>
                  <li class="flex items-center gap-1">
                    <mat-icon class="!text-sm !w-4 !h-4 text-slate-400">workspace_premium</mat-icon>
                    <span>
                      <strong class="text-slate-700 dark:text-slate-300">Experience: </strong>
                      {{ teacher.experienceYears }} Years
                    </span>
                  </li>
                </ul>
              </div>

              <!-- Contact detail footer in teacher card -->
              <div class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                <a [href]="'mailto:' + teacher.email" class="text-slate-400 hover:text-primary-500 flex items-center gap-1 transition-colors">
                  <mat-icon class="!text-sm !w-4 !h-4">email</mat-icon>
                  <span>{{ teacher.email }}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  `
})
export class FacultyComponent implements OnInit {
  langService = inject(LangService);
  private apiService = inject(ApiService);

  teachers = signal<Teacher[]>([]);

  departments = [
    { name: 'Administration', nameGu: 'વહીવટી અને સંચાલન' },
    { name: 'Science & Mathematics', nameGu: 'વિજ્ઞાન અને ગણિત' },
    { name: 'Languages', nameGu: 'ભાષાઓ' },
    { name: 'Physical Education', nameGu: 'શારીરિક શિક્ષણ' }
  ];

  ngOnInit() {
    this.apiService.getTeachers().subscribe(data => this.teachers.set(data));
  }

  getTeachersByDept(deptName: string): Teacher[] {
    return this.teachers().filter(t => t.department === deptName && t.status === 'Active');
  }

  getInitials(name: string): string {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
}

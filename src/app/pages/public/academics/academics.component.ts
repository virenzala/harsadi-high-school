import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { LangService } from '../../../core/services/lang.service';
import { ApiService } from '../../../core/services/api.service';
import { SchoolEvent } from '../../../core/models';

@Component({
  selector: 'app-academics',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatTabsModule],
  template: `
    <div class="py-12 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <!-- Header -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          {{ langService.translate('nav.academics') }}
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-400">
          Our GSEB affiliated curriculum is designed to support academic excellence and critical thinking.
        </p>
      </div>

      <!-- Curriculum Details -->
      <section class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 space-y-8">
          <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center text-white">
                <mat-icon>history_edu</mat-icon>
              </div>
              <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
                {{ langService.translate('academics.curriculum.title') }}
              </h2>
            </div>
            <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
              {{ langService.translate('academics.curriculum.desc') }}
            </p>
            
            <hr class="border-slate-100 dark:border-slate-800">
            
            <!-- Secondary Section -->
            <div class="space-y-3">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span class="w-1.5 h-6 bg-primary-500 rounded-full"></span>
                {{ langService.translate('academics.secondary.title') }}
              </h3>
              <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {{ langService.translate('academics.secondary.desc') }}
              </p>
            </div>

            <hr class="border-slate-100 dark:border-slate-800">

            <!-- Higher Secondary Section -->
            <div class="space-y-4">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span class="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                {{ langService.translate('academics.higher.title') }}
              </h3>
              <p class="text-sm text-slate-500 dark:text-slate-400">
                {{ langService.translate('academics.higher.streams') }}
              </p>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-5 border border-slate-100 dark:border-slate-800/30">
                  <span class="text-xs font-bold font-mono text-primary-500 tracking-wider uppercase block mb-1">Science Stream</span>
                  <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {{ langService.translate('academics.higher.science') }}
                  </p>
                </div>
                <div class="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-5 border border-slate-100 dark:border-slate-800/30">
                  <span class="text-xs font-bold font-mono text-indigo-500 tracking-wider uppercase block mb-1">General Stream</span>
                  <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {{ langService.translate('academics.higher.general') }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Examination details side panel -->
        <div class="bg-gradient-to-tr from-slate-900 to-slate-950 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div class="absolute -right-16 -top-16 w-48 h-48 bg-white/5 rounded-full blur-xl"></div>
          <div class="space-y-6 relative z-10">
            <div class="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-white">
              <mat-icon>task</mat-icon>
            </div>
            <h3 class="text-2xl font-bold">
              {{ langService.translate('academics.exams.title') }}
            </h3>
            <p class="text-sm text-slate-300 leading-relaxed">
              {{ langService.translate('academics.exams.desc') }}
            </p>
            <ul class="space-y-3 text-xs text-slate-400">
              <li class="flex items-center gap-2">
                <mat-icon class="text-amber-500 !text-sm !w-4 !h-4">check_circle</mat-icon>
                <span>First Terminal: October</span>
              </li>
              <li class="flex items-center gap-2">
                <mat-icon class="text-amber-500 !text-sm !w-4 !h-4">check_circle</mat-icon>
                <span>Second Terminal: January</span>
              </li>
              <li class="flex items-center gap-2">
                <mat-icon class="text-amber-500 !text-sm !w-4 !h-4">check_circle</mat-icon>
                <span>Final / Board Exams: March</span>
              </li>
            </ul>
          </div>
          <div class="pt-8 relative z-10 border-t border-white/10 mt-8 text-xs text-slate-500 font-mono">
            GSEB BOARD CODE: 24.085
          </div>
        </div>
      </section>

      <!-- Academic Calendar Section -->
      <section class="space-y-6">
        <h2 class="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <mat-icon class="text-primary-500 !text-3xl !w-8 !h-8">calendar_month</mat-icon>
          {{ langService.translate('academics.calendar.title') }}
        </h2>
        
        <div class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th class="py-4 px-6">Event Title</th>
                  <th class="py-4 px-6">Category</th>
                  <th class="py-4 px-6">Date</th>
                  <th class="py-4 px-6">Location</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50 text-sm">
                <tr *ngFor="let event of events()" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td class="py-4 px-6 font-bold text-slate-900 dark:text-white">
                    {{ langService.currentLang() === 'gu' ? event.titleGu : event.title }}
                  </td>
                  <td class="py-4 px-6">
                    <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-950/20 text-primary-700 dark:text-primary-400 border border-primary-200/20">
                      {{ langService.currentLang() === 'gu' ? event.categoryGu : event.category }}
                    </span>
                  </td>
                  <td class="py-4 px-6 font-mono text-slate-600 dark:text-slate-400">
                    {{ event.startDate | date:'mediumDate' }}
                  </td>
                  <td class="py-4 px-6 text-slate-500 dark:text-slate-400">
                    {{ langService.currentLang() === 'gu' ? event.locationGu : event.location }}
                  </td>
                </tr>
                <tr *ngIf="events().length === 0">
                  <td colspan="4" class="py-8 px-6 text-center text-slate-400">
                    No calendar events found.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  `
})
export class AcademicsComponent implements OnInit {
  langService = inject(LangService);
  private apiService = inject(ApiService);

  events = signal<SchoolEvent[]>([]);

  ngOnInit() {
    this.apiService.getEvents().subscribe(data => this.events.set(data));
  }
}

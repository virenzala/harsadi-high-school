import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="py-12 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <!-- Page Header -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          {{ langService.translate('nav.about') }}
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-400">
          Learn about our rich educational history, vision, values, infrastructure, and leadership.
        </p>
      </div>

      <!-- History Section -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <div class="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400">
            Est. 1984
          </div>
          <h2 class="text-3xl font-bold text-slate-900 dark:text-white">
            {{ langService.translate('about.history.title') }}
          </h2>
          <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ langService.translate('about.history.desc') }}
          </p>
          <div class="border-l-4 border-primary-500 pl-4 py-2 italic text-slate-600 dark:text-slate-400 text-sm">
            "For over four decades, our graduates have excelled in engineering, medical sciences, arts, and government services, contributing to Gujarat's progress."
          </div>
        </div>
        <div class="relative h-[350px] rounded-3xl overflow-hidden shadow-xl border border-slate-200/50 dark:border-slate-800">
          <img src="/school_building.png" alt="Shree Harshadi School Campus" class="w-full h-full object-cover">
        </div>
      </section>

      <!-- Vision, Mission & Philosophy Cards -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4">
          <div class="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center text-white">
            <mat-icon>visibility</mat-icon>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ langService.translate('about.vision.title') }}</h3>
          <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{{ langService.translate('about.vision.desc') }}</p>
        </div>

        <div class="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4">
          <div class="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center text-white">
            <mat-icon>track_changes</mat-icon>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ langService.translate('about.mission.title') }}</h3>
          <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{{ langService.translate('about.mission.desc') }}</p>
        </div>

        <div class="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4">
          <div class="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white">
            <mat-icon>psychology</mat-icon>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ langService.translate('about.philosophy.title') }}</h3>
          <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{{ langService.translate('about.philosophy.desc') }}</p>
        </div>
      </section>

      <!-- Infrastructure Section -->
      <section class="space-y-8">
        <div class="text-center space-y-2">
          <h2 class="text-3xl font-bold text-slate-900 dark:text-white">
            {{ langService.translate('about.infra.title') }}
          </h2>
          <p class="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Our campus offers standard infrastructure resources, allowing students to learn actively through practical classes.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Labs -->
          <div class="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800/50 shadow-sm flex flex-col group hover:-translate-y-1 transition-transform">
            <div class="h-48 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <mat-icon class="!w-16 !h-16 !text-6xl">biotech</mat-icon>
            </div>
            <div class="p-6 space-y-2 flex-grow">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{ langService.translate('about.infra.labs') }}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{{ langService.translate('about.infra.labs.desc') }}</p>
            </div>
          </div>

          <!-- Library -->
          <div class="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800/50 shadow-sm flex flex-col group hover:-translate-y-1 transition-transform">
            <div class="h-48 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <mat-icon class="!w-16 !h-16 !text-6xl">local_library</mat-icon>
            </div>
            <div class="p-6 space-y-2 flex-grow">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{ langService.translate('about.infra.library') }}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{{ langService.translate('about.infra.library.desc') }}</p>
            </div>
          </div>

          <!-- Playground -->
          <div class="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800/50 shadow-sm flex flex-col group hover:-translate-y-1 transition-transform">
            <div class="h-48 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <mat-icon class="!w-16 !h-16 !text-6xl">sports_soccer</mat-icon>
            </div>
            <div class="p-6 space-y-2 flex-grow">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{ langService.translate('about.infra.playground') }}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{{ langService.translate('about.infra.playground.desc') }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Management Team -->
      <section class="space-y-8">
        <h2 class="text-3xl font-bold text-slate-900 dark:text-white text-center">
          {{ langService.translate('about.management.title') }}
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let member of management()" class="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center font-bold text-lg border border-slate-200 dark:border-slate-700">
              {{ member.initials }}
            </div>
            <div>
              <h4 class="text-base font-bold text-slate-900 dark:text-white">
                {{ langService.currentLang() === 'gu' ? member.nameGu : member.name }}
              </h4>
              <p class="text-xs text-primary-500 dark:text-primary-400 font-medium font-mono">
                {{ langService.currentLang() === 'gu' ? member.roleGu : member.role }}
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  `
})
export class AboutComponent {
  langService = inject(LangService);

  management = signal([
    { name: 'Shri Kantilal J. Patel', nameGu: 'શ્રી કાંતિલાલ જે. પટેલ', role: 'President (Trust)', roleGu: 'પ્રમુખશ્રી (ટ્રસ્ટ)', initials: 'KP' },
    { name: 'Shri Ramanbhai B. Parmar', nameGu: 'શ્રી રમણભાઈ બી. પરમાર', role: 'Managing Trustee', roleGu: 'મેનેજિંગ ટ્રસ્ટી', initials: 'RP' },
    { name: 'Shri Jitendrabhai M. Patel', nameGu: 'શ્રી જીતેન્દ્રભાઈ એમ. પટેલ', role: 'Principal / Ex-Officio Secretary', roleGu: 'આચાર્યશ્રી / મંત્રી', initials: 'JP' },
    { name: 'Shri Dahyabhai L. Rathod', nameGu: 'શ્રી ડાહ્યાભાઈ એલ. રાઠોડ', role: 'Committee Member', roleGu: 'સમિતિ સભ્ય', initials: 'DR' },
    { name: 'Smt. Kamlaben S. Solanki', nameGu: 'શ્રીમતી કમળાબેન એસ. સોલંકી', role: 'Committee Member', roleGu: 'સમિતિ સભ્ય', initials: 'KS' }
  ]);
}

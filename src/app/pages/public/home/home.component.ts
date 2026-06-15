import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { LangService } from '../../../core/services/lang.service';
import { ApiService } from '../../../core/services/api.service';
import { Notice, SchoolEvent } from '../../../core/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule, MatCardModule],
  template: `
    <div class="space-y-20 pb-20 animate-fade-in">
      
      <!-- Hero Section -->
      <section class="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white">
        <!-- Background Image with Overlay -->
        <div class="absolute inset-0 z-0">
          <img src="/school_building.png" alt="Shree Harshadi High School Building" class="w-full h-full object-cover opacity-35 scale-105 transform motion-safe:animate-subtle-zoom">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-900/40"></div>
        </div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-8">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/20 text-primary-300 border border-primary-500/30 backdrop-blur-sm">
            <mat-icon class="!w-3.5 !h-3.5 !text-xs">star</mat-icon>
            {{ langService.translate('school.established') }}
          </span>

          <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight sm:leading-none">
            {{ langService.translate('hero.title') }}
          </h1>

          <p class="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            {{ langService.translate('hero.subtitle') }}
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a routerLink="/admissions" mat-flat-button color="primary" class="!px-8 !py-6 !text-base !rounded-xl !shadow-lg !shadow-primary-600/30 !flex !items-center !gap-2">
              <span>{{ langService.translate('btn.applyNow') }}</span>
              <mat-icon>arrow_forward</mat-icon>
            </a>
            <a routerLink="/about" mat-stroked-button class="!px-8 !py-6 !text-base !rounded-xl !text-white !border-white/30 hover:!bg-white/10 backdrop-blur-sm">
              <span>{{ langService.translate('btn.learnMore') }}</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-28 relative z-20">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div *ngFor="let stat of stats()" class="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-100 dark:border-slate-800/80 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white" [ngClass]="stat.bgColor">
              <mat-icon>{{ stat.icon }}</mat-icon>
            </div>
            <span class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-1">
              {{ stat.value }}
            </span>
            <span class="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              {{ langService.translate(stat.key) }}
            </span>
          </div>
        </div>
      </section>

      <!-- Welcome & Intro Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {{ langService.translate('home.intro.title') }}
          </h2>
          <p class="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ langService.translate('home.intro.text') }}
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div class="flex items-center gap-3">
              <mat-icon class="text-emerald-500 bg-emerald-500/10 p-1.5 rounded-lg !w-8 !h-8 !text-lg">done</mat-icon>
              <span class="font-medium">{{ langService.translate('school.board') }}</span>
            </div>
            <div class="flex items-center gap-3">
              <mat-icon class="text-emerald-500 bg-emerald-500/10 p-1.5 rounded-lg !w-8 !h-8 !text-lg">done</mat-icon>
              <span class="font-medium">{{ langService.translate('school.medium') }}</span>
            </div>
            <div class="flex items-center gap-3">
              <mat-icon class="text-emerald-500 bg-emerald-500/10 p-1.5 rounded-lg !w-8 !h-8 !text-lg">done</mat-icon>
              <span class="font-medium">Std 9 to 12 (Science/General)</span>
            </div>
            <div class="flex items-center gap-3">
              <mat-icon class="text-emerald-500 bg-emerald-500/10 p-1.5 rounded-lg !w-8 !h-8 !text-lg">done</mat-icon>
              <span class="font-medium">Established in 1984</span>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary-500 to-indigo-600 opacity-20 blur-lg"></div>
          <div class="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-800">
            <img src="/school_building.png" alt="Campus View" class="w-full h-[350px] object-cover">
          </div>
        </div>
      </section>

      <!-- Principal Message Section -->
      <section class="bg-slate-100 dark:bg-slate-900/60 py-16 transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div class="lg:col-span-1 text-center">
            <div class="w-40 h-40 rounded-full bg-gradient-to-tr from-primary-500 to-indigo-600 flex items-center justify-center text-white text-5xl font-extrabold mx-auto shadow-xl mb-4 border-4 border-white dark:border-slate-800">
              JP
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-1">
              {{ langService.translate('home.principal.name') }}
            </h3>
            <p class="text-xs text-primary-500 dark:text-primary-400 font-mono tracking-wider uppercase font-semibold">
              {{ langService.translate('home.principal.title') }}
            </p>
          </div>
          <div class="lg:col-span-2 space-y-6">
            <div class="relative">
              <mat-icon class="absolute -top-6 -left-6 !text-6xl text-slate-200 dark:text-slate-800/80 -z-10 !w-16 !h-16">format_quote</mat-icon>
              <p class="text-lg sm:text-xl text-slate-700 dark:text-slate-300 italic leading-relaxed">
                "{{ langService.currentLang() === 'gu' ? cmsContent().principalMessageGu : (langService.currentLang() === 'hi' ? cmsContent().principalMessageHi : cmsContent().principalMessage) }}"
              </p>
            </div>
            <hr class="border-slate-200 dark:border-slate-800">
            <p class="text-sm text-slate-500 dark:text-slate-400">
              Shree Harshadi High School has been dedicating its resources to the surrounding villages of Velvad since 1984. We take pride in cultivating disciplined minds and achieving high board passing rates consistently under GSEB.
            </p>
          </div>
        </div>
      </section>

      <!-- Vision & Mission Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Vision -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800/50 shadow-lg relative overflow-hidden group">
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-primary-500/10 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
          <div class="w-12 h-12 rounded-2xl bg-primary-500 flex items-center justify-center text-white mb-6">
            <mat-icon>visibility</mat-icon>
          </div>
          <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            {{ langService.translate('about.vision.title') }}
          </h3>
          <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ langService.currentLang() === 'gu' ? cmsContent().visionGu : (langService.currentLang() === 'hi' ? cmsContent().visionHi : cmsContent().vision) }}
          </p>
        </div>

        <!-- Mission -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800/50 shadow-lg relative overflow-hidden group">
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
          <div class="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center text-white mb-6">
            <mat-icon>track_changes</mat-icon>
          </div>
          <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            {{ langService.translate('about.mission.title') }}
          </h3>
          <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ langService.currentLang() === 'gu' ? cmsContent().missionGu : (langService.currentLang() === 'hi' ? cmsContent().missionHi : cmsContent().mission) }}
          </p>
        </div>
      </section>

      <!-- Notices & Events Grid -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Announcements/Notices -->
        <div class="lg:col-span-2 space-y-6">
          <div class="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 class="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {{ langService.translate('home.announcements.title') }}
            </h2>
            <a routerLink="/news" class="text-sm font-semibold text-primary-500 dark:text-primary-400 hover:underline">
              {{ langService.translate('btn.viewAll') }}
            </a>
          </div>

          <div class="space-y-4">
            <div *ngFor="let notice of notices().slice(0, 3)" class="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm flex gap-4 transition-all hover:shadow-md">
              <div class="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center text-slate-600 dark:text-slate-300 font-mono">
                <span class="text-[10px] uppercase font-bold text-slate-400">{{ notice.publishDate | date:'MMM' }}</span>
                <span class="text-base font-extrabold leading-none">{{ notice.publishDate | date:'dd' }}</span>
              </div>
              <div class="space-y-1 min-w-0 flex-grow">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold" [ngClass]="{
                    'bg-red-500/10 text-red-500': notice.isImportant,
                    'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400': !notice.isImportant
                  }">
                    {{ notice.isImportant ? 'Important' : (langService.currentLang() === 'gu' ? notice.categoryGu : notice.category) }}
                  </span>
                </div>
                <h4 class="text-base font-bold text-slate-900 dark:text-white truncate">
                  {{ langService.currentLang() === 'gu' ? notice.titleGu : notice.title }}
                </h4>
                <p class="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                  {{ langService.currentLang() === 'gu' ? notice.contentGu : notice.content }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Upcoming Events -->
        <div class="space-y-6">
          <div class="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 class="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {{ langService.translate('home.events.title') }}
            </h2>
            <a routerLink="/academics" class="text-sm font-semibold text-primary-500 dark:text-primary-400 hover:underline">
              {{ langService.translate('btn.viewAll') }}
            </a>
          </div>

          <div class="space-y-4">
            <div *ngFor="let event of events().slice(0, 3)" class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-3">
              <div class="flex justify-between items-start">
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-primary-500/10 text-primary-500 dark:text-primary-400">
                  {{ langService.currentLang() === 'gu' ? event.categoryGu : event.category }}
                </span>
                <span class="text-xs text-slate-400 font-mono">{{ event.startDate | date:'shortTime' }}</span>
              </div>
              <h4 class="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                {{ langService.currentLang() === 'gu' ? event.titleGu : event.title }}
              </h4>
              <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                {{ langService.currentLang() === 'gu' ? event.descriptionGu : event.description }}
              </p>
              <div class="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                <mat-icon class="!w-3.5 !h-3.5 !text-xs">location_on</mat-icon>
                <span>{{ langService.currentLang() === 'gu' ? event.locationGu : event.location }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Admission CTA Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative rounded-3xl overflow-hidden bg-gradient-to-tr from-primary-600 to-indigo-700 text-white p-12 text-center md:text-left md:flex justify-between items-center shadow-xl">
          <div class="absolute -right-20 -bottom-20 w-80 h-80 bg-white/5 rounded-full blur-2xl"></div>
          <div class="space-y-4 max-w-2xl relative z-10">
            <h2 class="text-3xl font-extrabold tracking-tight">
              {{ langService.translate('hero.cta') }}
            </h2>
            <p class="text-primary-100 text-base leading-relaxed">
              {{ langService.currentLang() === 'gu' ? cmsContent().admissionNoticeGu : (langService.currentLang() === 'hi' ? cmsContent().admissionNoticeHi : cmsContent().admissionNotice) }}
            </p>
          </div>
          <div class="mt-8 md:mt-0 flex-shrink-0 relative z-10">
            <a routerLink="/admissions" mat-flat-button class="!bg-white !text-primary-700 !px-8 !py-6 !text-base !rounded-xl !font-bold hover:!bg-slate-100 transition-colors shadow-lg">
              {{ langService.translate('btn.applyNow') }}
            </a>
          </div>
        </div>
      </section>

    </div>
  `
})
export class HomeComponent implements OnInit {
  langService = inject(LangService);
  private apiService = inject(ApiService);

  stats = signal<any[]>([
    { key: 'home.stats.years', value: '40+', icon: 'history', bgColor: 'bg-indigo-500', bgLight: 'bg-indigo-50 dark:bg-indigo-950/20' },
    { key: 'home.stats.students', value: '500+', icon: 'people', bgColor: 'bg-primary-500', bgLight: 'bg-primary-50 dark:bg-primary-950/20' },
    { key: 'home.stats.teachers', value: '25+', icon: 'diversity_3', bgColor: 'bg-emerald-500', bgLight: 'bg-emerald-50 dark:bg-emerald-950/20' },
    { key: 'home.stats.results', value: '100%', icon: 'military_tech', bgColor: 'bg-amber-500', bgLight: 'bg-amber-50 dark:bg-amber-950/20' }
  ]);

  notices = signal<Notice[]>([]);
  events = signal<SchoolEvent[]>([]);
  cmsContent = signal<any>({
    principalMessage: '',
    principalMessageGu: '',
    vision: '',
    visionGu: '',
    mission: '',
    missionGu: '',
    admissionNotice: '',
    admissionNoticeGu: ''
  });

  ngOnInit() {
    this.apiService.getNotices().subscribe(data => this.notices.set(data));
    this.apiService.getEvents().subscribe(data => this.events.set(data));
    this.apiService.getCMS().subscribe(data => this.cmsContent.set(data));
  }
}

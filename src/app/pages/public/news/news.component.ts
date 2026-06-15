import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { LangService } from '../../../core/services/lang.service';
import { ApiService } from '../../../core/services/api.service';
import { Notice } from '../../../core/models';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatIconModule, MatButtonModule],
  template: `
    <div class="py-12 space-y-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <!-- Header -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          {{ langService.translate('nav.news') }}
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-400">
          Official board circulars, announcements, competition updates, and exam alerts.
        </p>
      </div>

      <!-- Search & Filters -->
      <div class="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm">
        <form [formGroup]="searchForm" class="w-full sm:w-80">
          <mat-form-field appearance="outline" class="w-full !mb-0">
            <mat-label>Search notices...</mat-label>
            <input matInput formControlName="query" placeholder="Type keywords...">
            <mat-icon matSuffix>search</mat-icon>
          </mat-form-field>
        </form>

        <div class="flex flex-wrap gap-2 w-full sm:w-auto justify-start sm:justify-end">
          <button *ngFor="let cat of categories" 
                  (click)="activeCategory.set(cat)" 
                  class="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all"
                  [class.bg-primary-500]="activeCategory() === cat"
                  [class.text-white]="activeCategory() === cat"
                  [class.border-primary-500]="activeCategory() === cat"
                  [class.bg-slate-50]="activeCategory() !== cat"
                  [class.text-slate-600]="activeCategory() !== cat"
                  [class.border-slate-200]="activeCategory() !== cat"
                  [class.dark:bg-slate-800]="activeCategory() !== cat"
                  [class.dark:text-slate-300]="activeCategory() !== cat"
                  [class.dark:border-slate-700]="activeCategory() !== cat">
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Notices List -->
      <div class="space-y-6">
        <div *ngFor="let notice of filteredNotices()" 
             class="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800/80 shadow-sm space-y-4 relative overflow-hidden group">
          
          <!-- Important Notice red badge -->
          <div *ngIf="notice.isImportant" class="absolute top-0 right-0 bg-red-500 text-white px-4 py-1 rounded-bl-2xl text-[10px] font-black uppercase tracking-wider animate-pulse">
            Urgent Notice
          </div>

          <div class="flex items-center gap-2 text-xs text-slate-400">
            <span class="font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 px-2.5 py-0.5 rounded-md font-mono">
              {{ langService.currentLang() === 'gu' ? notice.categoryGu : notice.category }}
            </span>
            <span>&bull;</span>
            <span class="font-mono">{{ notice.publishDate | date:'mediumDate' }}</span>
          </div>

          <div class="space-y-2">
            <h3 class="text-xl font-bold text-slate-900 dark:text-white leading-tight">
              {{ langService.currentLang() === 'gu' ? notice.titleGu : notice.title }}
            </h3>
            <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
              {{ langService.currentLang() === 'gu' ? notice.contentGu : notice.content }}
            </p>
          </div>

          <!-- Attachment Mock Link -->
          <div class="pt-4 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center">
            <span class="text-xs text-slate-400">Audience: {{ notice.targetAudience }}</span>
            <button mat-stroked-button color="primary" class="!rounded-lg !text-xs">
              <mat-icon>download</mat-icon>
              <span>Download Circular (PDF)</span>
            </button>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="filteredNotices().length === 0" class="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/50 text-slate-400">
          <mat-icon class="!w-12 !h-12 !text-5xl mb-2 text-slate-300">notifications_off</mat-icon>
          <p>No notices matching the search filters were found.</p>
        </div>
      </div>

    </div>
  `
})
export class NewsComponent implements OnInit {
  langService = inject(LangService);
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  notices = signal<Notice[]>([]);
  activeCategory = signal<string>('All');
  searchForm: FormGroup;

  categories = ['All', 'Admissions', 'Examination', 'Sports', 'General'];

  constructor() {
    this.searchForm = this.fb.group({
      query: ['']
    });
  }

  ngOnInit() {
    this.apiService.getNotices().subscribe(data => this.notices.set(data));
  }

  filteredNotices() {
    const list = this.notices();
    const query = this.searchForm.value.query.toLowerCase().trim();
    const activeCat = this.activeCategory();

    return list.filter(item => {
      const matchesCategory = activeCat === 'All' || item.category === activeCat;
      const matchesSearch = !query || 
        item.title.toLowerCase().includes(query) || 
        item.titleGu.toLowerCase().includes(query) || 
        item.content.toLowerCase().includes(query) || 
        item.contentGu.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }
}

import { Component, inject } from '@angular/core';
import { LangService, LangType } from '../../../core/services/lang.service';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatMenuModule, MatIconModule],
  template: `
    <button mat-button [matMenuTriggerFor]="menu" class="!flex !items-center !gap-1 text-slate-700 dark:text-slate-200">
      <mat-icon class="mr-1">translate</mat-icon>
      <span>{{ getLangName() }}</span>
      <mat-icon class="ml-0.5 text-xs">keyboard_arrow_down</mat-icon>
    </button>
    <mat-menu #menu="matMenu" class="dark:bg-slate-900">
      <button mat-menu-item (click)="selectLang('gu')" [class.font-semibold]="langService.currentLang() === 'gu'" class="dark:text-slate-200 dark:hover:bg-slate-800">
        ગુજરાતી (Gujarati)
      </button>
      <button mat-menu-item (click)="selectLang('en')" [class.font-semibold]="langService.currentLang() === 'en'" class="dark:text-slate-200 dark:hover:bg-slate-800">
        English (English)
      </button>
      <button mat-menu-item (click)="selectLang('hi')" [class.font-semibold]="langService.currentLang() === 'hi'" class="dark:text-slate-200 dark:hover:bg-slate-800">
        हिन्दी (Hindi)
      </button>
    </mat-menu>
  `
})
export class LanguageSelectorComponent {
  langService = inject(LangService);

  selectLang(lang: LangType) {
    this.langService.setLanguage(lang);
  }

  getLangName(): string {
    const lang = this.langService.currentLang();
    if (lang === 'gu') return 'ગુજરાતી';
    if (lang === 'hi') return 'हिन्दी';
    return 'English';
  }
}

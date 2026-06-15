import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  template: `
    <button mat-icon-button 
            (click)="themeService.toggleTheme()" 
            [title]="themeService.currentTheme() === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'" 
            class="relative flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full p-2 transition-all duration-200 hover:scale-105 active:scale-95 group focus:outline-none">
      @if (themeService.currentTheme() === 'light') {
        <mat-icon class="text-amber-500 transition-transform duration-500 group-hover:rotate-45">dark_mode</mat-icon>
      } @else {
        <mat-icon class="text-amber-400 transition-transform duration-500 group-hover:rotate-90">light_mode</mat-icon>
      }
    </button>
  `
})
export class ThemeToggleComponent {
  themeService = inject(ThemeService);
}

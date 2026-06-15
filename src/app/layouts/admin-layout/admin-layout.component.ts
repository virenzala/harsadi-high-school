import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle/theme-toggle.component';
import { LangService } from '../../core/services/lang.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatButtonModule,
    MatIconModule,
    ThemeToggleComponent
  ],
  template: `
    <div class="min-h-screen flex bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-200">
      
      <!-- Sidebar Desktop -->
      <aside class="hidden lg:flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 shrink-0">
        <div class="h-20 flex items-center gap-3 px-6 border-b border-slate-800 bg-slate-950">
          <div class="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white">
            <mat-icon class="!w-5 !h-5 !text-lg">shield</mat-icon>
          </div>
          <div>
            <h2 class="text-white font-bold text-sm leading-tight">Harshadi Admin</h2>
            <p class="text-[10px] text-slate-500 font-mono">v1.0.0</p>
          </div>
        </div>
        
        <nav class="flex-grow p-4 space-y-1 overflow-y-auto">
          <a *ngFor="let item of menuItems" 
             [routerLink]="item.path" 
             routerLinkActive="bg-primary-600 text-white shadow-md shadow-primary-600/10"
             [routerLinkActiveOptions]="{exact: item.exact}"
             class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-slate-800 hover:text-white transition-all duration-150">
            <mat-icon>{{ item.icon }}</mat-icon>
            <span>{{ item.label }}</span>
          </a>
        </nav>

        <div class="p-4 border-t border-slate-800">
          <button (click)="authService.logout()" class="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all">
            <mat-icon>logout</mat-icon>
            <span>{{ langService.translate('nav.logout') }}</span>
          </button>
        </div>
      </aside>

      <!-- Mobile Sidebar Drawer Overlay -->
      <div *ngIf="isMobileSidebarOpen()" class="lg:hidden fixed inset-0 z-50 flex">
        <div class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" (click)="toggleMobileSidebar()"></div>
        <aside class="relative flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 h-full animate-slide-in">
          <div class="h-20 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-950">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white">
                <mat-icon>shield</mat-icon>
              </div>
              <h2 class="text-white font-bold text-sm leading-tight">Harshadi Admin</h2>
            </div>
            <button mat-icon-button (click)="toggleMobileSidebar()">
              <mat-icon class="text-slate-400">close</mat-icon>
            </button>
          </div>

          <nav class="flex-grow p-4 space-y-1 overflow-y-auto">
            <a *ngFor="let item of menuItems" 
               [routerLink]="item.path" 
               routerLinkActive="bg-primary-600 text-white shadow-md"
               [routerLinkActiveOptions]="{exact: item.exact}"
               (click)="isMobileSidebarOpen.set(false)"
               class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-slate-800 hover:text-white transition-all">
              <mat-icon>{{ item.icon }}</mat-icon>
              <span>{{ item.label }}</span>
            </a>
          </nav>

          <div class="p-4 border-t border-slate-800">
            <button (click)="authService.logout()" class="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all">
              <mat-icon>logout</mat-icon>
              <span>{{ langService.translate('nav.logout') }}</span>
            </button>
          </div>
        </aside>
      </div>

      <!-- Main Panel Wrapper -->
      <div class="flex-grow flex flex-col min-w-0">
        <!-- Top Nav Bar -->
        <header class="h-20 bg-white dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/80 flex items-center justify-between px-4 sm:px-8 z-30 transition-colors">
          <div class="flex items-center gap-4">
            <!-- Mobile Menu Toggle -->
            <button mat-icon-button (click)="toggleMobileSidebar()" class="lg:hidden text-slate-600 dark:text-slate-300">
              <mat-icon>menu</mat-icon>
            </button>
            <h1 class="text-lg sm:text-xl font-bold tracking-tight text-slate-800 dark:text-white">
              Admin Portal
            </h1>
          </div>

          <div class="flex items-center gap-3">
            <app-theme-toggle></app-theme-toggle>
            
            <span class="w-[1px] h-6 bg-slate-200 dark:bg-slate-800"></span>

            <!-- Admin Profile Details -->
            <div class="flex items-center gap-3">
              <div class="hidden sm:flex flex-col text-right">
                <span class="text-sm font-semibold text-slate-800 dark:text-slate-200">{{ authService.currentUser()?.name || 'Administrator' }}</span>
                <span class="text-[10px] text-slate-400 font-mono">SYSTEM ADMIN</span>
              </div>
              <div class="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold border border-slate-300/40 dark:border-slate-700/50 shadow-inner">
                AD
              </div>
            </div>
          </div>
        </header>

        <!-- Main Viewport Router Outlet -->
        <main class="flex-grow p-4 sm:p-8 overflow-y-auto">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `
})
export class AdminLayoutComponent {
  authService = inject(AuthService);
  langService = inject(LangService);
  
  isMobileSidebarOpen = signal(false);

  menuItems = [
    { path: '/admin', label: 'Dashboard', icon: 'dashboard', exact: true },
    { path: '/admin/students', label: 'Students', icon: 'people', exact: false },
    { path: '/admin/teachers', label: 'Teachers', icon: 'diversity_3', exact: false },
    { path: '/admin/admissions', label: 'Admissions', icon: 'assignment_turned_in', exact: false },
    { path: '/admin/results', label: 'Results', icon: 'analytics', exact: false },
    { path: '/admin/notices', label: 'Notices & Events', icon: 'notifications', exact: false },
    { path: '/admin/gallery', label: 'Gallery', icon: 'photo_library', exact: false },
    { path: '/admin/cms', label: 'CMS & Settings', icon: 'settings', exact: false },
    { path: '/', label: 'Back to Website', icon: 'public', exact: false }
  ];

  toggleMobileSidebar() {
    this.isMobileSidebarOpen.update(val => !val);
  }
}

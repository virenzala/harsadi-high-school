import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { LangService } from '../../core/services/lang.service';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle/theme-toggle.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    ThemeToggleComponent
  ],
  template: `
    <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <!-- Top banner for announcements -->
      <div class="bg-gradient-to-r from-primary-900 via-primary-800 to-indigo-950 text-slate-100 text-xs py-2 px-4 flex justify-between items-center z-50 shadow-sm border-b border-primary-800/40">
        <div class="flex items-center gap-4">
          <a href="tel:+919876501234" class="flex items-center gap-1.5 hover:text-accent-300 transition-colors duration-150">
            <mat-icon class="!w-4 !h-4 !text-sm flex items-center justify-center">phone</mat-icon>
            <span>+91 98765 01234</span>
          </a>
          <span class="h-3 w-px bg-slate-700/50 hidden sm:inline"></span>
          <a href="mailto:info@harshadi.edu" class="hidden sm:flex items-center gap-1.5 hover:text-accent-300 transition-colors duration-150">
            <mat-icon class="!w-4 !h-4 !text-sm flex items-center justify-center">email</mat-icon>
            <span>info&#64;harshadi.edu</span>
          </a>
        </div>
        
        <div class="hidden lg:flex items-center gap-2 bg-primary-950/40 px-3 py-1 rounded-full border border-primary-700/30">
          <span class="flex h-2 w-2 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
          </span>
          <span class="text-[11px] font-medium text-slate-300">{{ langService.translate('hero.cta') }}</span>
        </div>

        <div class="flex items-center gap-3">
          <!-- Quick Language Selector Pills -->
          <div class="flex items-center gap-1 bg-primary-950/50 px-2 py-0.5 rounded-md border border-slate-700/30 text-[11px]">
            <button (click)="langService.setLanguage('gu')" 
                    [class.text-accent-400]="langService.currentLang() === 'gu'"
                    [class.text-slate-400]="langService.currentLang() !== 'gu'"
                    class="px-1.5 py-0.5 font-semibold hover:text-slate-200 transition-colors duration-150">ગુજરાતી</button>
            <span class="text-slate-700">|</span>
            <button (click)="langService.setLanguage('hi')" 
                    [class.text-accent-400]="langService.currentLang() === 'hi'"
                    [class.text-slate-400]="langService.currentLang() !== 'hi'"
                    class="px-1.5 py-0.5 font-semibold hover:text-slate-200 transition-colors duration-150">हिन्दी</button>
            <span class="text-slate-700">|</span>
            <button (click)="langService.setLanguage('en')" 
                    [class.text-accent-400]="langService.currentLang() === 'en'"
                    [class.text-slate-400]="langService.currentLang() !== 'en'"
                    class="px-1.5 py-0.5 font-semibold hover:text-slate-200 transition-colors duration-150">English</button>
          </div>
          <span class="h-3 w-px bg-slate-700/50 hidden md:inline"></span>
          <span class="hidden md:inline text-slate-400">{{ langService.translate('school.board') }}</span>
        </div>
      </div>

      <!-- Main Header -->
      <header class="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-b border-slate-200/40 dark:border-slate-800/40 shadow-sm transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <!-- Logo & Branding -->
          <a routerLink="/" class="flex items-center gap-3 group">
            <!-- SVG Crest -->
            <svg viewBox="0 0 100 100" class="w-12 h-12 filter drop-shadow-sm transition-transform duration-300 group-hover:scale-105" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#a37542" stroke-width="2" />
              <circle cx="50" cy="50" r="42" fill="url(#crestGrad)" />
              <defs>
                <linearGradient id="crestGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#1e3a8a" />
                  <stop offset="100%" stop-color="#0f1e2f" />
                </linearGradient>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#fbbf24" />
                  <stop offset="50%" stop-color="#d97706" />
                  <stop offset="100%" stop-color="#b45309" />
                </linearGradient>
              </defs>
              <!-- Shield -->
              <path d="M50,22 C62,22 68,28 68,40 C68,58 50,72 50,72 C50,72 32,58 32,40 C32,28 38,22 50,22 Z" fill="none" stroke="url(#goldGrad)" stroke-width="1.8" />
              <!-- Glowing Sun -->
              <circle cx="50" cy="34" r="5" fill="url(#goldGrad)" />
              <path d="M50,25 L50,28 M50,40 L50,43 M41,34 L44,34 M56,34 L59,34" stroke="url(#goldGrad)" stroke-width="1" stroke-linecap="round" />
              <!-- Open Book -->
              <path d="M38,50 Q44,47 50,50 Q56,47 62,50 L62,60 Q56,57 50,60 Q44,57 38,60 Z" fill="url(#goldGrad)" />
              <path d="M50,50 L50,60" stroke="#1e3a8a" stroke-width="1" />
              <text x="50" y="69" fill="#d5b995" font-family="'Inter', sans-serif" font-size="6" font-weight="bold" text-anchor="middle" letter-spacing="0.5">1984</text>
            </svg>
            <div class="flex flex-col">
              <h1 class="text-sm md:text-base font-bold tracking-tight text-slate-800 dark:text-slate-100 group-hover:text-primary-500 transition-colors uppercase leading-tight font-sans">
                {{ langService.translate('school.name') }}
              </h1>
              <p class="text-[10px] md:text-xs text-accent-600 dark:text-accent-400 font-semibold tracking-wider uppercase leading-none mt-0.5">
                {{ langService.translate('school.location') }}
              </p>
            </div>
          </a>

          <!-- Desktop Navigation -->
          <nav class="hidden lg:flex items-center gap-1">
            <!-- Home -->
            <a routerLink="/" 
               routerLinkActive="text-primary-500 dark:text-primary-400 font-semibold" 
               [routerLinkActiveOptions]="{exact: true}"
               class="relative px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-all duration-200">
              {{ langService.translate('nav.home') }}
            </a>

            <!-- About Us Dropdown -->
            <button [matMenuTriggerFor]="aboutMenu" 
                    class="px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-all duration-200 flex items-center gap-0.5">
              <span>{{ langService.translate('nav.about') }}</span>
              <mat-icon class="!text-xs !w-4 !h-4 flex items-center justify-center text-slate-400">keyboard_arrow_down</mat-icon>
            </button>
            <mat-menu #aboutMenu="matMenu" class="dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50">
              <a routerLink="/about" mat-menu-item class="dark:text-slate-200 dark:hover:bg-slate-800">
                <mat-icon class="mr-2 text-slate-400">info</mat-icon>
                <span>{{ langService.translate('about.history.title') }}</span>
              </a>
              <a routerLink="/faculty" mat-menu-item class="dark:text-slate-200 dark:hover:bg-slate-800">
                <mat-icon class="mr-2 text-slate-400">groups</mat-icon>
                <span>{{ langService.translate('nav.faculty') }}</span>
              </a>
            </mat-menu>

            <!-- Academics Dropdown -->
            <button [matMenuTriggerFor]="academicsMenu" 
                    class="px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-all duration-200 flex items-center gap-0.5">
              <span>{{ langService.translate('nav.academics') }}</span>
              <mat-icon class="!text-xs !w-4 !h-4 flex items-center justify-center text-slate-400">keyboard_arrow_down</mat-icon>
            </button>
            <mat-menu #academicsMenu="matMenu" class="dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50">
              <a routerLink="/academics" mat-menu-item class="dark:text-slate-200 dark:hover:bg-slate-800">
                <mat-icon class="mr-2 text-slate-400">menu_book</mat-icon>
                <span>{{ langService.translate('academics.curriculum.title') }}</span>
              </a>
              <a routerLink="/student-corner" mat-menu-item class="dark:text-slate-200 dark:hover:bg-slate-800">
                <mat-icon class="mr-2 text-slate-400">school</mat-icon>
                <span>{{ langService.translate('nav.studentCorner') }}</span>
              </a>
            </mat-menu>

            <!-- Admissions -->
            <a routerLink="/admissions" 
               routerLinkActive="text-primary-500 dark:text-primary-400 font-semibold"
               class="px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-all duration-200">
              {{ langService.translate('nav.admissions') }}
            </a>

            <!-- Media & Gallery Dropdown -->
            <button [matMenuTriggerFor]="mediaMenu" 
                    class="px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-all duration-200 flex items-center gap-0.5">
              <span>{{ langService.translate('nav.media') }}</span>
              <mat-icon class="!text-xs !w-4 !h-4 flex items-center justify-center text-slate-400">keyboard_arrow_down</mat-icon>
            </button>
            <mat-menu #mediaMenu="matMenu" class="dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50">
              <a routerLink="/news" mat-menu-item class="dark:text-slate-200 dark:hover:bg-slate-800">
                <mat-icon class="mr-2 text-slate-400">campaign</mat-icon>
                <span>{{ langService.translate('nav.news') }}</span>
              </a>
              <a routerLink="/gallery" mat-menu-item class="dark:text-slate-200 dark:hover:bg-slate-800">
                <mat-icon class="mr-2 text-slate-400">collections</mat-icon>
                <span>{{ langService.translate('nav.gallery') }}</span>
              </a>
            </mat-menu>

            <!-- Contact Us -->
            <a routerLink="/contact" 
               routerLinkActive="text-primary-500 dark:text-primary-400 font-semibold"
               class="px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-all duration-200">
              {{ langService.translate('nav.contact') }}
            </a>
          </nav>

          <!-- Action Items (Language, Theme, Admin, Menu Trigger) -->
          <div class="flex items-center gap-2">
            <app-theme-toggle></app-theme-toggle>
            
            <!-- Login/Dashboard Action Button -->
            <a *ngIf="!authService.isAuthenticated()" routerLink="/login" 
               class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-primary-600 to-indigo-650 hover:from-primary-500 hover:to-indigo-550 text-white rounded-full text-xs font-semibold shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-200 transform hover:-translate-y-0.5">
              <mat-icon class="!w-4 !h-4 !text-base flex items-center justify-center">login</mat-icon>
              <span>{{ langService.translate('nav.login') }}</span>
            </a>
            <a *ngIf="authService.isAuthenticated()" routerLink="/admin" 
               class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-accent-600 to-amber-700 hover:from-accent-500 hover:to-amber-600 text-white rounded-full text-xs font-semibold shadow-md shadow-accent-500/10 hover:shadow-lg hover:shadow-accent-500/20 transition-all duration-200 transform hover:-translate-y-0.5">
              <mat-icon class="!w-4 !h-4 !text-base flex items-center justify-center">dashboard</mat-icon>
              <span>{{ langService.translate('nav.admin') }}</span>
            </a>

            <!-- Mobile Menu Button -->
            <button (click)="toggleMobileMenu()" 
                    class="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none">
              <mat-icon class="!w-6 !h-6 flex items-center justify-center">{{ isMobileMenuOpen() ? 'close' : 'menu' }}</mat-icon>
            </button>
          </div>
        </div>

        <!-- Mobile Side Drawer -->
        <div *ngIf="isMobileMenuOpen()" class="lg:hidden fixed inset-0 z-50 flex justify-end animate-fade-in">
          <!-- Backdrop -->
          <div (click)="isMobileMenuOpen.set(false)" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
          
          <!-- Drawer Content -->
          <div class="relative w-[280px] max-w-sm h-full bg-white dark:bg-slate-950 shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between z-10 animate-slide-in">
            <!-- Drawer Header -->
            <div class="p-4 border-b border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <!-- Small SVG Crest -->
                <svg viewBox="0 0 100 100" class="w-8 h-8 filter drop-shadow-sm" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="46" fill="none" stroke="#a37542" stroke-width="2.5" />
                  <circle cx="50" cy="50" r="42" fill="url(#crestGradDrawer)" />
                  <defs>
                    <linearGradient id="crestGradDrawer" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#1e3a8a" />
                      <stop offset="100%" stop-color="#0f1e2f" />
                    </linearGradient>
                  </defs>
                  <path d="M50,22 C62,22 68,28 68,40 C68,58 50,72 50,72 C50,72 32,58 32,40 C32,28 38,22 50,22 Z" fill="none" stroke="gold" stroke-width="2" />
                  <path d="M38,50 Q44,47 50,50 Q56,47 62,50 L62,60 Q56,57 50,60 Q44,57 38,60 Z" fill="gold" />
                </svg>
                <span class="text-sm font-bold text-slate-800 dark:text-slate-100">SHHS Velvad</span>
              </div>
              <button (click)="isMobileMenuOpen.set(false)" 
                      class="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <mat-icon class="!w-5 !h-5 !text-lg flex items-center justify-center">close</mat-icon>
              </button>
            </div>

            <!-- Drawer Content (Scrollable Navigation) -->
            <div class="flex-grow overflow-y-auto px-4 py-4 space-y-4">
              <nav class="space-y-1">
                <!-- Home -->
                <a routerLink="/" 
                   routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold" 
                   [routerLinkActiveOptions]="{exact: true}"
                   (click)="isMobileMenuOpen.set(false)"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                  <mat-icon class="text-slate-400 !text-lg !w-5 !h-5 flex items-center justify-center">home</mat-icon>
                  <span>{{ langService.translate('nav.home') }}</span>
                </a>

                <!-- About Accordion / Group -->
                <div class="space-y-1">
                  <div class="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {{ langService.translate('nav.about') }}
                  </div>
                  <a routerLink="/about" 
                     routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold"
                     (click)="isMobileMenuOpen.set(false)"
                     class="flex items-center gap-3 px-6 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                    <mat-icon class="text-slate-400 !text-base !w-4 !h-4 flex items-center justify-center">info</mat-icon>
                    <span>{{ langService.translate('about.history.title') }}</span>
                  </a>
                  <a routerLink="/faculty" 
                     routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold"
                     (click)="isMobileMenuOpen.set(false)"
                     class="flex items-center gap-3 px-6 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                    <mat-icon class="text-slate-400 !text-base !w-4 !h-4 flex items-center justify-center">groups</mat-icon>
                    <span>{{ langService.translate('nav.faculty') }}</span>
                  </a>
                </div>

                <!-- Academics Accordion / Group -->
                <div class="space-y-1 pt-2">
                  <div class="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {{ langService.translate('nav.academics') }}
                  </div>
                  <a routerLink="/academics" 
                     routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold"
                     (click)="isMobileMenuOpen.set(false)"
                     class="flex items-center gap-3 px-6 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                    <mat-icon class="text-slate-400 !text-base !w-4 !h-4 flex items-center justify-center">menu_book</mat-icon>
                    <span>{{ langService.translate('academics.curriculum.title') }}</span>
                  </a>
                  <a routerLink="/student-corner" 
                     routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold"
                     (click)="isMobileMenuOpen.set(false)"
                     class="flex items-center gap-3 px-6 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                    <mat-icon class="text-slate-400 !text-base !w-4 !h-4 flex items-center justify-center">account_box</mat-icon>
                    <span>{{ langService.translate('nav.studentCorner') }}</span>
                  </a>
                </div>

                <!-- Admissions -->
                <a routerLink="/admissions" 
                   routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold"
                   (click)="isMobileMenuOpen.set(false)"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all pt-3">
                  <mat-icon class="text-slate-400 !text-lg !w-5 !h-5 flex items-center justify-center">assignment_ind</mat-icon>
                  <span>{{ langService.translate('nav.admissions') }}</span>
                </a>

                <!-- Media Accordion / Group -->
                <div class="space-y-1 pt-2">
                  <div class="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {{ langService.translate('nav.media') }}
                  </div>
                  <a routerLink="/news" 
                     routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold"
                     (click)="isMobileMenuOpen.set(false)"
                     class="flex items-center gap-3 px-6 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                    <mat-icon class="text-slate-400 !text-base !w-4 !h-4 flex items-center justify-center">campaign</mat-icon>
                    <span>{{ langService.translate('nav.news') }}</span>
                  </a>
                  <a routerLink="/gallery" 
                     routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold"
                     (click)="isMobileMenuOpen.set(false)"
                     class="flex items-center gap-3 px-6 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                    <mat-icon class="text-slate-400 !text-base !w-4 !h-4 flex items-center justify-center">collections</mat-icon>
                    <span>{{ langService.translate('nav.gallery') }}</span>
                  </a>
                </div>

                <!-- Contact Us -->
                <a routerLink="/contact" 
                   routerLinkActive="text-primary-500 bg-primary-50/50 dark:bg-primary-950/20 font-semibold"
                   (click)="isMobileMenuOpen.set(false)"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all pt-3">
                  <mat-icon class="text-slate-400 !text-lg !w-5 !h-5 flex items-center justify-center">contact_support</mat-icon>
                  <span>{{ langService.translate('nav.contact') }}</span>
                </a>
              </nav>
            </div>

            <!-- Drawer Footer (Portal buttons, Quick contact info) -->
            <div class="p-4 border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/40 space-y-4">
              <!-- Auth Actions -->
              <div>
                <a *ngIf="!authService.isAuthenticated()" routerLink="/login" 
                   (click)="isMobileMenuOpen.set(false)"
                   class="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-primary-600 to-indigo-650 text-white rounded-lg text-xs font-semibold shadow-sm hover:from-primary-500 hover:to-indigo-550 transition-colors">
                  <mat-icon class="!w-4 !h-4 !text-base flex items-center justify-center">login</mat-icon>
                  <span>{{ langService.translate('nav.login') }}</span>
                </a>
                <a *ngIf="authService.isAuthenticated()" routerLink="/admin" 
                   (click)="isMobileMenuOpen.set(false)"
                   class="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-accent-600 to-amber-700 text-white rounded-lg text-xs font-semibold shadow-sm hover:from-accent-500 hover:to-amber-600 transition-colors">
                  <mat-icon class="!w-4 !h-4 !text-base flex items-center justify-center">dashboard</mat-icon>
                  <span>{{ langService.translate('nav.admin') }}</span>
                </a>
              </div>

              <!-- Quick Contacts -->
              <div class="text-[10px] text-slate-500 dark:text-slate-400 space-y-1">
                <div class="flex items-center gap-1.5">
                  <mat-icon class="!w-3 !h-3 !text-xs flex items-center justify-center text-slate-400">phone</mat-icon>
                  <span>+91 98765 01234</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <mat-icon class="!w-3 !h-3 !text-xs flex items-center justify-center text-slate-400">email</mat-icon>
                  <span>info&#64;harshadi.edu</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content Area -->
      <main class="flex-grow">
        <router-outlet></router-outlet>
      </main>

      <!-- Footer -->
      <footer class="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <!-- School Brand Details -->
            <div class="space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-lg bg-primary-500 flex items-center justify-center text-white">
                  <mat-icon>school</mat-icon>
                </div>
                <h3 class="text-white font-bold text-lg leading-tight">
                  {{ langService.translate('school.name') }}
                </h3>
              </div>
              <p class="text-sm text-slate-400">
                Cultivating excellence, discipline, and moral values since 1984. Affiliated with the Gujarat Secondary and Higher Secondary Education Board (GSEB).
              </p>
              <div class="flex gap-3 text-slate-400">
                <a href="#" class="hover:text-white"><mat-icon class="!w-5 !h-5 !text-lg">facebook</mat-icon></a>
                <a href="#" class="hover:text-white"><mat-icon class="!w-5 !h-5 !text-lg">play_arrow</mat-icon></a>
                <a href="#" class="hover:text-white"><mat-icon class="!w-5 !h-5 !text-lg">language</mat-icon></a>
              </div>
            </div>

            <!-- Quick Links -->
            <div>
              <h3 class="text-white font-semibold mb-4 text-base tracking-wide uppercase">Quick Links</h3>
              <ul class="space-y-2 text-sm">
                <li><a routerLink="/about" class="hover:text-white transition-colors">{{ langService.translate('nav.about') }}</a></li>
                <li><a routerLink="/academics" class="hover:text-white transition-colors">{{ langService.translate('nav.academics') }}</a></li>
                <li><a routerLink="/admissions" class="hover:text-white transition-colors">{{ langService.translate('nav.admissions') }}</a></li>
                <li><a routerLink="/student-corner" class="hover:text-white transition-colors">{{ langService.translate('nav.studentCorner') }}</a></li>
                <li><a routerLink="/gallery" class="hover:text-white transition-colors">{{ langService.translate('nav.gallery') }}</a></li>
              </ul>
            </div>

            <!-- Academics Section -->
            <div>
              <h3 class="text-white font-semibold mb-4 text-base tracking-wide uppercase">Academics</h3>
              <ul class="space-y-2 text-sm text-slate-400">
                <li>Secondary Section (Std 9 & 10)</li>
                <li>H.S.C General Stream (Std 11 & 12)</li>
                <li>H.S.C Science Stream (Std 11 & 12)</li>
                <li>Gujarati Medium (GSEB Board)</li>
                <li>Establishment: 1984</li>
              </ul>
            </div>

            <!-- Contact Details -->
            <div>
              <h3 class="text-white font-semibold mb-4 text-base tracking-wide uppercase">Contact Info</h3>
              <ul class="space-y-3 text-sm">
                <li class="flex items-start gap-2">
                  <mat-icon class="text-slate-400 !text-base mt-0.5">location_on</mat-icon>
                  <span>At & Post Velvad, Taluka Godhra,<br>Panchmahal, Gujarat - 389120</span>
                </li>
                <li class="flex items-center gap-2">
                  <mat-icon class="text-slate-400 !text-base">phone</mat-icon>
                  <a href="tel:+919876501234" class="hover:text-white">+91 98765 01234</a>
                </li>
                <li class="flex items-center gap-2">
                  <mat-icon class="text-slate-400 !text-base">email</mat-icon>
                  <a href="mailto:info@harshadi.edu" class="hover:text-white">info&#64;harshadi.edu</a>
                </li>
              </ul>
            </div>
          </div>

          <!-- Bottom Footer -->
          <div class="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>&copy; 2026 Shree Harshadi High School, Velvad. All Rights Reserved.</p>
            <p class="flex items-center gap-1">
              <span>Managed by School Trust</span>
              <span>&bull;</span>
              <span>Made with Angular & Tailwind</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class PublicLayoutComponent {
  langService = inject(LangService);
  authService = inject(AuthService);
  
  isMobileMenuOpen = signal(false);

  navLinks = [
    { path: '/', key: 'nav.home', exact: true },
    { path: '/about', key: 'nav.about', exact: false },
    { path: '/academics', key: 'nav.academics', exact: false },
    { path: '/admissions', key: 'nav.admissions', exact: false },
    { path: '/faculty', key: 'nav.faculty', exact: false },
    { path: '/student-corner', key: 'nav.studentCorner', exact: false },
    { path: '/gallery', key: 'nav.gallery', exact: false },
    { path: '/news', key: 'nav.news', exact: false },
    { path: '/contact', key: 'nav.contact', exact: false }
  ];

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(val => !val);
  }
}

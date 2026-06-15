import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LangService } from '../../../core/services/lang.service';

interface GalleryItem {
  id: string;
  title: string;
  titleGu: string;
  category: 'Campus' | 'Sports' | 'Cultural' | 'Annual';
  image: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <div class="py-12 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
      
      <!-- Header -->
      <div class="text-center space-y-4 max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          {{ langService.translate('gallery.title') }}
        </h1>
        <p class="text-lg text-slate-600 dark:text-slate-400">
          {{ langService.translate('gallery.subtitle') }}
        </p>
      </div>

      <!-- Filters -->
      <div class="flex flex-wrap gap-2 justify-center">
        <button *ngFor="let filter of filters" 
                (click)="activeFilter.set(filter.key)" 
                class="px-4 py-2 rounded-full text-xs font-semibold border transition-all"
                [class.bg-primary-500]="activeFilter() === filter.key"
                [class.text-white]="activeFilter() === filter.key"
                [class.border-primary-500]="activeFilter() === filter.key"
                [class.bg-white]="activeFilter() !== filter.key"
                [class.text-slate-700]="activeFilter() !== filter.key"
                [class.border-slate-200]="activeFilter() !== filter.key"
                [class.dark:bg-slate-900]="activeFilter() !== filter.key"
                [class.dark:text-slate-200]="activeFilter() !== filter.key"
                [class.dark:border-slate-800]="activeFilter() !== filter.key">
          {{ langService.translate(filter.labelKey) }}
        </button>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div *ngFor="let item of filteredItems()" 
             (click)="openLightbox(item)"
             class="group relative h-64 rounded-3xl overflow-hidden shadow-sm border border-slate-200/40 dark:border-slate-800/40 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          
          <!-- Image -->
          <img [src]="item.image" [alt]="item.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
          
          <!-- Overlay on Hover -->
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
            <div class="space-y-1 text-white">
              <span class="text-[10px] font-bold uppercase tracking-wider bg-primary-500/80 px-2 py-0.5 rounded">
                {{ item.category }}
              </span>
              <h3 class="text-base font-bold">
                {{ langService.currentLang() === 'gu' ? item.titleGu : item.title }}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <!-- Lightbox Modal -->
      <div *ngIf="activeItem()" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
        <button mat-icon-button (click)="closeLightbox()" class="absolute top-4 right-4 text-white hover:bg-white/10">
          <mat-icon>close</mat-icon>
        </button>
        <div class="max-w-4xl max-h-[80vh] flex flex-col items-center gap-4 animate-scale-up">
          <img [src]="activeItem()?.image" [alt]="activeItem()?.title" class="max-w-full max-h-[70vh] rounded-2xl object-contain shadow-2xl">
          <div class="text-center text-white space-y-1">
            <span class="text-xs uppercase font-bold text-primary-400">{{ activeItem()?.category }}</span>
            <h3 class="text-lg font-bold">
              {{ langService.currentLang() === 'gu' ? activeItem()?.titleGu : activeItem()?.title }}
            </h3>
          </div>
        </div>
      </div>

    </div>
  `
})
export class GalleryComponent {
  langService = inject(LangService);

  activeFilter = signal<string>('all');
  activeItem = signal<GalleryItem | null>(null);

  filters = [
    { key: 'all', labelKey: 'gallery.all' },
    { key: 'Campus', labelKey: 'gallery.campus' },
    { key: 'Sports', labelKey: 'gallery.sports' },
    { key: 'Cultural', labelKey: 'gallery.cultural' },
    { key: 'Annual', labelKey: 'gallery.annual' }
  ];

  // Using school_building image to keep assets functional and valid
  items = signal<GalleryItem[]>([
    { id: '1', title: 'Main School Building Entrance', titleGu: 'શાળાના મુખ્ય મકાનનું પ્રવેશદ્વાર', category: 'Campus', image: '/school_building.png' },
    { id: '2', title: 'Science Laboratory Facility', titleGu: 'શાળા વિજ્ઞાન પ્રયોગશાળા', category: 'Campus', image: '/school_building.png' },
    { id: '3', title: 'Volleyball District Tournament', titleGu: 'વોલીબોલ જીલ્લા કક્ષાની ટુર્નામેન્ટ', category: 'Sports', image: '/school_building.png' },
    { id: '4', title: 'Kabaddi Competition Final', titleGu: 'કબડ્ડી સ્પર્ધા ફાઈનલ મેચ', category: 'Sports', image: '/school_building.png' },
    { id: '5', title: 'Janmashtami Celebration Puja', titleGu: 'શાળા મધ્યે જન્માષ્ટમી મહોત્સવ ઉજવણી', category: 'Cultural', image: '/school_building.png' },
    { id: '6', title: 'Navratri Garba Celebration', titleGu: 'નવરાત્રી ગરબા મહોત્સવ', category: 'Cultural', image: '/school_building.png' },
    { id: '7', title: 'Annual Day Prize Distribution', titleGu: 'વાર્ષિક મહોત્સવ ઇનામ વિતરણ', category: 'Annual', image: '/school_building.png' },
    { id: '8', title: 'Annual Cultural Stage Drama', titleGu: 'વાર્ષિક સ્નેહમિલન સાંસ્કૃતિક નાટક', category: 'Annual', image: '/school_building.png' }
  ]);

  filteredItems() {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.items();
    }
    return this.items().filter(item => item.category === filter);
  }

  openLightbox(item: GalleryItem) {
    this.activeItem.set(item);
  }

  closeLightbox() {
    this.activeItem.set(null);
  }
}

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';

interface GalleryItem {
  id: string;
  title: string;
  titleGu: string;
  category: 'Campus' | 'Sports' | 'Cultural' | 'Annual';
  image: string;
}

@Component({
  selector: 'app-gallery-mgmt',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatSelectModule, MatFormFieldModule, MatIconModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Top Bar -->
      <div class="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Media Gallery Manager</h2>
          <p class="text-xs text-slate-500">Upload new campus snapshots and classify them by category tags.</p>
        </div>
        <button mat-flat-button color="primary" (click)="openAddForm()" *ngIf="!showForm()" class="!px-6 !py-5 !rounded-xl !shadow">
          <mat-icon>add_photo_alternate</mat-icon>
          <span>Upload Image</span>
        </button>
      </div>

      <!-- Upload Form Mock Panel -->
      <div *ngIf="showForm()" class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
        <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">Upload Snapshot</h3>
          <button mat-icon-button (click)="closeForm()"><mat-icon>close</mat-icon></button>
        </div>

        <form [formGroup]="uploadForm" (ngSubmit)="saveImage()" class="space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Image Title (English) *</mat-label>
              <input matInput formControlName="title" placeholder="e.g. Science Exhibition">
            </mat-form-field>
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>તસવીર શીર્ષક (ગુજરાતી) *</mat-label>
              <input matInput formControlName="titleGu" placeholder="દા.ત. વિજ્ઞાન મેળો">
            </mat-form-field>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Category *</mat-label>
              <mat-select formControlName="category">
                <mat-option value="Campus">Campus</mat-option>
                <mat-option value="Sports">Sports</mat-option>
                <mat-option value="Cultural">Cultural</mat-option>
                <mat-option value="Annual">Annual</mat-option>
              </mat-select>
            </mat-form-field>

            <div class="flex flex-col justify-center border border-dashed border-slate-250 dark:border-slate-800 rounded-2xl p-4 text-center bg-slate-50 dark:bg-slate-950">
              <span class="text-xs text-slate-550 font-bold mb-1">Simulated Image Attachment</span>
              <span class="text-[10px] text-slate-400 font-mono">Uses school_building.png as template</span>
            </div>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button mat-stroked-button type="button" (click)="closeForm()" class="!px-6 !py-5 !rounded-xl">Cancel</button>
            <button mat-flat-button color="primary" type="submit" [disabled]="uploadForm.invalid" class="!px-8 !py-5 !rounded-xl !shadow-md">
              Publish to Gallery
            </button>
          </div>
        </form>
      </div>

      <!-- Gallery Grid view -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6" *ngIf="!showForm()">
        <div *ngFor="let item of items()" class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm group relative flex flex-col justify-between h-72">
          
          <div class="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-950">
            <img [src]="item.image" [alt]="item.title" class="w-full h-full object-cover">
            <span class="absolute top-3 left-3 px-2 py-0.5 rounded text-[9px] font-bold bg-slate-900/80 text-white border border-white/10">
              {{ item.category }}
            </span>
          </div>

          <div class="p-4 flex items-center justify-between flex-grow">
            <div class="min-w-0 pr-2">
              <h4 class="text-xs font-bold text-slate-900 dark:text-white truncate">{{ item.title }}</h4>
              <p class="text-[10px] text-slate-400 truncate">{{ item.titleGu }}</p>
            </div>
            <button mat-icon-button color="warn" (click)="deleteItem(item.id)">
              <mat-icon class="!text-sm">delete</mat-icon>
            </button>
          </div>

        </div>
      </div>

    </div>
  `
})
export class GalleryMgmtComponent {
  private fb = inject(FormBuilder);

  showForm = signal(false);
  uploadForm: FormGroup;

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

  constructor() {
    this.uploadForm = this.fb.group({
      title: ['', Validators.required],
      titleGu: ['', Validators.required],
      category: ['Campus', Validators.required]
    });
  }

  openAddForm() {
    this.uploadForm.reset({
      category: 'Campus'
    });
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
  }

  saveImage() {
    if (this.uploadForm.valid) {
      const formValue = this.uploadForm.value;
      const newItem: GalleryItem = {
        id: `img-${Date.now()}`,
        title: formValue.title,
        titleGu: formValue.titleGu,
        category: formValue.category,
        image: '/school_building.png' // Mock upload uses our beautiful building photo
      };

      this.items.update(list => [...list, newItem]);
      this.closeForm();
    }
  }

  deleteItem(id: string) {
    if (confirm('Are you sure you want to remove this image?')) {
      this.items.update(list => list.filter(item => item.id !== id));
    }
  }
}

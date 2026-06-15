import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { ApiService } from '../../../core/services/api.service';
import { Notice, SchoolEvent } from '../../../core/models';

@Component({
  selector: 'app-notices-mgmt',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatTabsModule
  ],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Top Bar -->
      <div>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Announcements & Event Calendar</h2>
        <p class="text-xs text-slate-500">Publish notices, pin important announcements, and coordinate calendar events.</p>
      </div>

      <mat-tab-group class="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 shadow-sm border border-slate-200/50 dark:border-slate-800">
        
        <!-- Notices Tab -->
        <mat-tab label="School Notices">
          <div class="py-6 space-y-6">
            <div class="flex justify-between items-center">
              <h3 class="text-base font-bold text-slate-800 dark:text-slate-200">Active Notice Board</h3>
              <button mat-flat-button color="primary" (click)="openNoticeForm()" *ngIf="!showNoticeForm()">
                <mat-icon>add</mat-icon>
                <span>Write Notice</span>
              </button>
            </div>

            <!-- Notice Editor Form -->
            <form *ngIf="showNoticeForm()" [formGroup]="noticeForm" (ngSubmit)="saveNotice()" class="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 space-y-5">
              <h4 class="text-sm font-bold">{{ isEditingNotice() ? 'Edit Notice' : 'New Notice' }}</h4>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Notice Title (English) *</mat-label>
                  <input matInput formControlName="title">
                </mat-form-field>
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>શીર્ષક (ગુજરાતી) *</mat-label>
                  <input matInput formControlName="titleGu">
                </mat-form-field>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Content (English) *</mat-label>
                  <textarea matInput formControlName="content" rows="3"></textarea>
                </mat-form-field>
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>વિગતવાર વર્ણન (ગુજરાતી) *</mat-label>
                  <textarea matInput formControlName="contentGu" rows="3"></textarea>
                </mat-form-field>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Category *</mat-label>
                  <mat-select formControlName="category" (selectionChange)="updateNoticeCategoryGu($event.value)">
                    <mat-option value="General">General</mat-option>
                    <mat-option value="Examination">Examination</mat-option>
                    <mat-option value="Sports">Sports</mat-option>
                    <mat-option value="Admissions">Admissions</mat-option>
                    <mat-option value="Holiday">Holiday</mat-option>
                  </mat-select>
                </mat-form-field>

                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Target Audience *</mat-label>
                  <mat-select formControlName="targetAudience">
                    <mat-option value="All">All</mat-option>
                    <mat-option value="Students">Students</mat-option>
                    <mat-option value="Teachers">Teachers</mat-option>
                    <mat-option value="Parents">Parents</mat-option>
                  </mat-select>
                </mat-form-field>

                <div class="flex items-center">
                  <label class="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-350">
                    <input type="checkbox" formControlName="isImportant" class="rounded border-slate-300 text-primary-600 focus:ring-primary-500 h-4 w-4">
                    <span>Mark as Urgent / Important</span>
                  </label>
                </div>
              </div>

              <div class="flex justify-end gap-3 pt-2">
                <button mat-stroked-button type="button" (click)="closeNoticeForm()">Cancel</button>
                <button mat-flat-button color="primary" type="submit" [disabled]="noticeForm.invalid">Save Notice</button>
              </div>
            </form>

            <!-- Table list of notices -->
            <div class="overflow-x-auto border border-slate-100 dark:border-slate-800 rounded-2xl" *ngIf="!showNoticeForm()">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-850 text-slate-500 font-bold">
                    <th class="py-3 px-4">Notice Title</th>
                    <th class="py-3 px-4">Category</th>
                    <th class="py-3 px-4">Date</th>
                    <th class="py-3 px-4">Audience</th>
                    <th class="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50">
                  <tr *ngFor="let notice of notices()" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                    <td class="py-3 px-4">
                      <div class="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{{ notice.title }}</span>
                        <span *ngIf="notice.isImportant" class="bg-red-500 text-white px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider animate-pulse">Urgent</span>
                      </div>
                      <div class="text-[10px] text-slate-400 truncate max-w-xs">{{ notice.content }}</div>
                    </td>
                    <td class="py-3 px-4 font-semibold">{{ notice.category }}</td>
                    <td class="py-3 px-4 font-mono text-slate-500">{{ notice.publishDate }}</td>
                    <td class="py-3 px-4 text-slate-500">{{ notice.targetAudience }}</td>
                    <td class="py-3 px-4 text-center">
                      <div class="flex justify-center gap-1">
                        <button mat-icon-button color="primary" (click)="openEditNoticeForm(notice)"><mat-icon class="!text-sm">edit</mat-icon></button>
                        <button mat-icon-button color="warn" (click)="deleteNotice(notice.id)"><mat-icon class="!text-sm">delete</mat-icon></button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </mat-tab>

        <!-- Events Tab -->
        <mat-tab label="Calendar Events">
          <div class="py-6 space-y-6">
            <div class="flex justify-between items-center">
              <h3 class="text-base font-bold text-slate-800 dark:text-slate-200">School Calendar Schedule</h3>
              <button mat-flat-button color="primary" (click)="openEventForm()" *ngIf="!showEventForm()">
                <mat-icon>add</mat-icon>
                <span>Add Event</span>
              </button>
            </div>

            <!-- Event Editor Form -->
            <form *ngIf="showEventForm()" [formGroup]="eventForm" (ngSubmit)="saveEvent()" class="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 space-y-5">
              <h4 class="text-sm font-bold">{{ isEditingEvent() ? 'Edit Event' : 'New Event' }}</h4>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Event Title (English) *</mat-label>
                  <input matInput formControlName="title">
                </mat-form-field>
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>કાર્યક્રમ શીર્ષક (ગુજરાતી) *</mat-label>
                  <input matInput formControlName="titleGu">
                </mat-form-field>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Description (English) *</mat-label>
                  <textarea matInput formControlName="description" rows="2"></textarea>
                </mat-form-field>
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>વિગત (ગુજરાતી) *</mat-label>
                  <textarea matInput formControlName="descriptionGu" rows="2"></textarea>
                </mat-form-field>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-4 gap-6">
                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Start Date & Time *</mat-label>
                  <input matInput type="datetime-local" formControlName="startDate">
                </mat-form-field>

                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Category *</mat-label>
                  <mat-select formControlName="category" (selectionChange)="updateEventCategoryGu($event.value)">
                    <mat-option value="Academic">Academic</mat-option>
                    <mat-option value="Holiday">Holiday</mat-option>
                    <mat-option value="Sports">Sports</mat-option>
                    <mat-option value="Cultural">Cultural</mat-option>
                    <mat-option value="Celebration">Celebration</mat-option>
                  </mat-select>
                </mat-form-field>

                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Location (English) *</mat-label>
                  <input matInput formControlName="location">
                </mat-form-field>

                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>સ્થળ (ગુજરાતી) *</mat-label>
                  <input matInput formControlName="locationGu">
                </mat-form-field>
              </div>

              <div class="flex justify-end gap-3 pt-2">
                <button mat-stroked-button type="button" (click)="closeEventForm()">Cancel</button>
                <button mat-flat-button color="primary" type="submit" [disabled]="eventForm.invalid">Save Event</button>
              </div>
            </form>

            <!-- Table list of events -->
            <div class="overflow-x-auto border border-slate-100 dark:border-slate-800 rounded-2xl" *ngIf="!showEventForm()">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-850 text-slate-500 font-bold">
                    <th class="py-3 px-4">Event Title</th>
                    <th class="py-3 px-4">Category</th>
                    <th class="py-3 px-4">Start Date</th>
                    <th class="py-3 px-4">Location</th>
                    <th class="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50">
                  <tr *ngFor="let event of events()" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                    <td class="py-3 px-4">
                      <div class="font-bold text-slate-900 dark:text-white">{{ event.title }}</div>
                      <div class="text-[10px] text-slate-400 truncate max-w-xs">{{ event.description }}</div>
                    </td>
                    <td class="py-3 px-4 font-semibold">{{ event.category }}</td>
                    <td class="py-3 px-4 font-mono text-slate-500">{{ event.startDate | date:'short' }}</td>
                    <td class="py-3 px-4 text-slate-500">{{ event.location }}</td>
                    <td class="py-3 px-4 text-center">
                      <div class="flex justify-center gap-1">
                        <button mat-icon-button color="primary" (click)="openEditEventForm(event)"><mat-icon class="!text-sm">edit</mat-icon></button>
                        <button mat-icon-button color="warn" (click)="deleteEvent(event.id)"><mat-icon class="!text-sm">delete</mat-icon></button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </mat-tab>

      </mat-tab-group>

    </div>
  `
})
export class NoticesMgmtComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  notices = signal<Notice[]>([]);
  events = signal<SchoolEvent[]>([]);

  showNoticeForm = signal(false);
  isEditingNotice = signal(false);
  editingNoticeId = signal<string | null>(null);

  showEventForm = signal(false);
  isEditingEvent = signal(false);
  editingEventId = signal<string | null>(null);

  noticeForm: FormGroup;
  eventForm: FormGroup;

  constructor() {
    this.noticeForm = this.fb.group({
      title: ['', Validators.required],
      titleGu: ['', Validators.required],
      content: ['', Validators.required],
      contentGu: ['', Validators.required],
      category: ['General', Validators.required],
      categoryGu: ['સામાન્ય', Validators.required],
      targetAudience: ['All', Validators.required],
      isImportant: [false, Validators.required]
    });

    this.eventForm = this.fb.group({
      title: ['', Validators.required],
      titleGu: ['', Validators.required],
      description: ['', Validators.required],
      descriptionGu: ['', Validators.required],
      startDate: ['', Validators.required],
      location: ['', Validators.required],
      locationGu: ['', Validators.required],
      category: ['Academic', Validators.required],
      categoryGu: ['શૈક્ષણિક', Validators.required]
    });
  }

  ngOnInit() {
    this.loadNotices();
    this.loadEvents();
  }

  loadNotices() {
    this.apiService.getNotices().subscribe(data => this.notices.set(data));
  }

  loadEvents() {
    this.apiService.getEvents().subscribe(data => this.events.set(data));
  }

  updateNoticeCategoryGu(cat: string) {
    const mappings: Record<string, string> = {
      'General': 'સામાન્ય',
      'Examination': 'પરીક્ષા',
      'Sports': 'રમતગમત',
      'Admissions': 'પ્રવેશ',
      'Holiday': 'રજા'
    };
    this.noticeForm.patchValue({ categoryGu: mappings[cat] || cat });
  }

  updateEventCategoryGu(cat: string) {
    const mappings: Record<string, string> = {
      'Academic': 'શૈક્ષણિક',
      'Holiday': 'રજા',
      'Sports': 'રમતગમત',
      'Cultural': 'સાંસ્કૃતિક',
      'Celebration': 'ઉજવણી'
    };
    this.eventForm.patchValue({ categoryGu: mappings[cat] || cat });
  }

  // Notice Form controls
  openNoticeForm() {
    this.noticeForm.reset({
      category: 'General',
      categoryGu: 'સામાન્ય',
      targetAudience: 'All',
      isImportant: false
    });
    this.isEditingNotice.set(false);
    this.editingNoticeId.set(null);
    this.showNoticeForm.set(true);
  }

  openEditNoticeForm(notice: Notice) {
    this.noticeForm.patchValue(notice);
    this.isEditingNotice.set(true);
    this.editingNoticeId.set(notice.id);
    this.showNoticeForm.set(true);
  }

  closeNoticeForm() {
    this.showNoticeForm.set(false);
    this.isEditingNotice.set(false);
    this.editingNoticeId.set(null);
  }

  saveNotice() {
    if (this.noticeForm.valid) {
      const formValue = this.noticeForm.value;
      if (this.isEditingNotice()) {
        const id = this.editingNoticeId()!;
        this.apiService.updateNotice(id, formValue).subscribe(() => {
          this.loadNotices();
          this.closeNoticeForm();
        });
      } else {
        const data = {
          ...formValue,
          publishDate: new Date().toISOString().split('T')[0]
        };
        this.apiService.createNotice(data).subscribe(() => {
          this.loadNotices();
          this.closeNoticeForm();
        });
      }
    }
  }

  deleteNotice(id: string) {
    if (confirm('Are you sure you want to delete this notice?')) {
      this.apiService.deleteNotice(id).subscribe(() => this.loadNotices());
    }
  }

  // Event Form controls
  openEventForm() {
    this.eventForm.reset({
      category: 'Academic',
      categoryGu: 'શૈક્ષણિક'
    });
    this.isEditingEvent.set(false);
    this.editingEventId.set(null);
    this.showEventForm.set(true);
  }

  openEditEventForm(event: SchoolEvent) {
    this.eventForm.patchValue(event);
    this.isEditingEvent.set(true);
    this.editingEventId.set(event.id);
    this.showEventForm.set(true);
  }

  closeEventForm() {
    this.showEventForm.set(false);
    this.isEditingEvent.set(false);
    this.editingEventId.set(null);
  }

  saveEvent() {
    if (this.eventForm.valid) {
      const formValue = this.eventForm.value;
      if (this.isEditingEvent()) {
        const id = this.editingEventId()!;
        this.apiService.updateEvent(id, formValue).subscribe(() => {
          this.loadEvents();
          this.closeEventForm();
        });
      } else {
        this.apiService.createEvent(formValue).subscribe(() => {
          this.loadEvents();
          this.closeEventForm();
        });
      }
    }
  }

  deleteEvent(id: string) {
    if (confirm('Are you sure you want to delete this event from the calendar?')) {
      this.apiService.deleteEvent(id).subscribe(() => this.loadEvents());
    }
  }
}

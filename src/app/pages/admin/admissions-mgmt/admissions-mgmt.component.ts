import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../../core/services/api.service';
import { AdmissionRequest, Student } from '../../../core/models';

@Component({
  selector: 'app-admissions-mgmt',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      
      <!-- Title -->
      <div>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Admission Request Center</h2>
        <p class="text-xs text-slate-500">Review online student applications, check details, and approve registration.</p>
      </div>

      <!-- Main Layout: Grid when detail view is active, else table -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        <!-- Table List (Spans 2 columns if detail is open, else 3) -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm"
             [ngClass]="activeRequest() ? 'xl:col-span-2' : 'xl:col-span-3'">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-150 dark:border-slate-800 text-slate-500 uppercase font-semibold">
                  <th class="py-4 px-6">Applicant Name</th>
                  <th class="py-4 px-6">Class</th>
                  <th class="py-4 px-6">Guardian / Phone</th>
                  <th class="py-4 px-6">Score</th>
                  <th class="py-4 px-6 text-center">Status</th>
                  <th class="py-4 px-6 text-center">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50 text-slate-700 dark:text-slate-300">
                <tr *ngFor="let item of admissions()" 
                    (click)="selectRequest(item)"
                    class="cursor-pointer transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/20"
                    [class.bg-primary-50/50]="activeRequest()?.id === item.id"
                    [class.dark:bg-primary-950/10]="activeRequest()?.id === item.id">
                  <td class="py-4 px-6">
                    <div class="font-bold text-slate-900 dark:text-white">{{ item.studentName }}</div>
                    <div class="text-[10px] text-slate-400">{{ item.studentNameGu }}</div>
                  </td>
                  <td class="py-4 px-6 font-semibold">Class {{ item.className }}</td>
                  <td class="py-4 px-6">
                    <div>{{ item.parentName }}</div>
                    <div class="text-[10px] text-slate-400 font-mono">{{ item.phone }}</div>
                  </td>
                  <td class="py-4 px-6 font-mono font-bold">{{ item.percentage ? item.percentage + '%' : 'N/A' }}</td>
                  <td class="py-4 px-6 text-center">
                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold" [ngClass]="{
                      'bg-amber-500/10 text-amber-500': item.status === 'Pending',
                      'bg-emerald-500/10 text-emerald-500': item.status === 'Approved',
                      'bg-red-500/10 text-red-500': item.status === 'Rejected'
                    }">{{ item.status }}</span>
                  </td>
                  <td class="py-4 px-6 text-center">
                    <button mat-stroked-button class="!rounded-lg !text-xs !px-3 !py-1" (click)="$event.stopPropagation(); selectRequest(item)">
                      Review
                    </button>
                  </td>
                </tr>
                <tr *ngIf="admissions().length === 0">
                  <td colspan="6" class="py-8 text-center text-slate-400">No admission applications submitted yet.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Detail Sidebar View -->
        <div *ngIf="activeRequest()" class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-6 animate-slide-in">
          <div class="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">Application Profile</span>
              <h3 class="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                {{ activeRequest()?.studentName }}
              </h3>
            </div>
            <button mat-icon-button (click)="activeRequest.set(null)">
              <mat-icon>close</mat-icon>
            </button>
          </div>

          <!-- Detailed Attributes -->
          <div class="space-y-4 text-xs">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <span class="text-slate-450 block mb-0.5">Gujarati Name</span>
                <span class="font-bold text-slate-800 dark:text-slate-200">{{ activeRequest()?.studentNameGu }}</span>
              </div>
              <div>
                <span class="text-slate-450 block mb-0.5">Class Requested</span>
                <span class="font-bold text-slate-800 dark:text-slate-200">Class {{ activeRequest()?.className }}</span>
              </div>
              <div>
                <span class="text-slate-450 block mb-0.5">Date of Birth</span>
                <span class="font-bold text-slate-800 dark:text-slate-200 font-mono">{{ activeRequest()?.dob }}</span>
              </div>
              <div>
                <span class="text-slate-450 block mb-0.5">Gender</span>
                <span class="font-bold text-slate-800 dark:text-slate-200">{{ activeRequest()?.gender }}</span>
              </div>
            </div>

            <hr class="border-slate-100 dark:border-slate-850">

            <div>
              <span class="text-slate-450 block mb-0.5">Parent / Guardian Name</span>
              <span class="font-semibold text-slate-800 dark:text-slate-200">{{ activeRequest()?.parentName }}</span>
              <span class="text-[10px] text-slate-400 block font-mono">{{ activeRequest()?.phone }}</span>
            </div>

            <div>
              <span class="text-slate-450 block mb-0.5">Previous School attended</span>
              <span class="font-semibold text-slate-800 dark:text-slate-200">
                {{ activeRequest()?.previousSchool || 'N/A' }}
              </span>
            </div>

            <div>
              <span class="text-slate-450 block mb-0.5">Address</span>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                {{ activeRequest()?.address }}
              </p>
            </div>

            <!-- Documents checklist mock -->
            <div>
              <span class="text-slate-450 block mb-2">Documents Attached</span>
              <div class="flex flex-wrap gap-1.5">
                <span *ngFor="let doc of activeRequest()?.documentsUploaded" class="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded text-[10px] font-semibold border border-slate-200/45 dark:border-slate-700/50">
                  <mat-icon class="!text-xs !w-3 !h-3">attach_file</mat-icon>
                  <span>{{ doc }}</span>
                </span>
              </div>
            </div>
          </div>

          <!-- Decision Action buttons -->
          <div class="pt-6 border-t border-slate-100 dark:border-slate-850 flex flex-col gap-2" *ngIf="activeRequest()?.status === 'Pending'">
            <button mat-flat-button color="primary" class="w-full !py-6 !rounded-xl !shadow-md" (click)="approveApplication()">
              <mat-icon>check_circle</mat-icon>
              <span>Approve & Enroll Student</span>
            </button>
            <button mat-stroked-button color="warn" class="w-full !py-6 !rounded-xl" (click)="rejectApplication()">
              <mat-icon>cancel</mat-icon>
              <span>Reject Application</span>
            </button>
          </div>

          <!-- Already processed details status notice -->
          <div class="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-200/50 dark:border-slate-800 rounded-2xl text-center text-xs text-slate-500 font-semibold" *ngIf="activeRequest()?.status !== 'Pending'">
            This application was processed as <span class="font-black text-primary-500">{{ activeRequest()?.status }}</span>.
          </div>
        </div>

      </div>

    </div>
  `
})
export class AdmissionsMgmtComponent implements OnInit {
  private apiService = inject(ApiService);

  admissions = signal<AdmissionRequest[]>([]);
  activeRequest = signal<AdmissionRequest | null>(null);

  ngOnInit() {
    this.loadAdmissions();
  }

  loadAdmissions() {
    this.apiService.getAdmissions().subscribe(data => this.admissions.set(data));
  }

  selectRequest(item: AdmissionRequest) {
    this.activeRequest.set(item);
  }

  approveApplication() {
    const app = this.activeRequest();
    if (app) {
      // 1. Update application status
      this.apiService.updateAdmission(app.id, { status: 'Approved' }).subscribe(() => {
        // 2. Automatically enroll student in Student DB
        const newStudent: Partial<Student> = {
          name: app.studentName,
          nameGu: app.studentNameGu,
          rollNumber: `G10${Math.floor(100 + Math.random() * 900)}`, // Auto generate roll number
          className: app.className,
          section: 'A',
          gender: app.gender,
          dob: app.dob,
          parentName: app.parentName,
          parentNameGu: app.parentNameGu,
          phone: app.phone,
          email: app.email,
          address: app.address,
          addressGu: app.addressGu,
          status: 'Active'
        };

        this.apiService.createStudent(newStudent).subscribe(() => {
          this.loadAdmissions();
          this.activeRequest.set(null);
        });
      });
    }
  }

  rejectApplication() {
    const app = this.activeRequest();
    if (app) {
      this.apiService.updateAdmission(app.id, { status: 'Rejected' }).subscribe(() => {
        this.loadAdmissions();
        this.activeRequest.set(null);
      });
    }
  }
}

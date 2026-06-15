import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../../../core/services/api.service';
import { AdmissionRequest } from '../../../core/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div class="space-y-8 animate-fade-in">
      
      <!-- Stats Grid -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let card of statsCards" class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
              {{ card.label }}
            </span>
            <span class="text-3xl font-extrabold text-slate-900 dark:text-white block">
              {{ card.value }}
            </span>
          </div>
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-white" [ngClass]="card.color">
            <mat-icon>{{ card.icon }}</mat-icon>
          </div>
        </div>
      </section>

      <!-- Charts Section (Pure SVG Responsive Charts) -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <!-- Line Chart: Enrollment Trend -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">Student Enrollment History</h3>
            <p class="text-xs text-slate-400">Total registered student count (1984 - 2026)</p>
          </div>
          
          <div class="w-full h-64 relative bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/80 p-4">
            <!-- SVG Plotting -->
            <svg viewBox="0 0 500 200" class="w-full h-full text-slate-300 dark:text-slate-800" stroke="currentColor" fill="none">
              <!-- Y Axis lines -->
              <line x1="40" y1="20" x2="480" y2="20" stroke-width="0.5" stroke-dasharray="3,3"></line>
              <line x1="40" y1="60" x2="480" y2="60" stroke-width="0.5" stroke-dasharray="3,3"></line>
              <line x1="40" y1="100" x2="480" y2="100" stroke-width="0.5" stroke-dasharray="3,3"></line>
              <line x1="40" y1="140" x2="480" y2="140" stroke-width="0.5" stroke-dasharray="3,3"></line>
              <line x1="40" y1="170" x2="480" y2="170" stroke-width="1"></line>

              <!-- Y Labels -->
              <text x="30" y="24" font-size="8" fill="#94a3b8" text-anchor="end" stroke="none">500</text>
              <text x="30" y="64" font-size="8" fill="#94a3b8" text-anchor="end" stroke="none">350</text>
              <text x="30" y="104" font-size="8" fill="#94a3b8" text-anchor="end" stroke="none">200</text>
              <text x="30" y="144" font-size="8" fill="#94a3b8" text-anchor="end" stroke="none">50</text>

              <!-- Data path (calculated from raw data points: (1984, 45), (1994, 120), (2004, 240), (2014, 380), (2024, 490), (2026, 520)) -->
              <!-- Normalized points: 1984: (40, 165), 1994: (120, 140), 2004: (200, 105), 2014: (280, 65), 2024: (360, 25), 2026: (440, 15) -->
              <path d="M 40 165 L 120 140 L 200 105 L 280 65 L 360 25 L 440 15" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
              
              <!-- Shading under the line -->
              <path d="M 40 165 L 120 140 L 200 105 L 280 65 L 360 25 L 440 15 L 440 170 L 40 170 Z" fill="#3b82f6" fill-opacity="0.05" stroke="none"></path>

              <!-- Data dots -->
              <circle cx="40" cy="165" r="4" fill="#3b82f6" stroke="#ffffff" stroke-width="1.5"></circle>
              <circle cx="120" cy="140" r="4" fill="#3b82f6" stroke="#ffffff" stroke-width="1.5"></circle>
              <circle cx="200" cy="105" r="4" fill="#3b82f6" stroke="#ffffff" stroke-width="1.5"></circle>
              <circle cx="280" cy="65" r="4" fill="#3b82f6" stroke="#ffffff" stroke-width="1.5"></circle>
              <circle cx="360" cy="25" r="4" fill="#3b82f6" stroke="#ffffff" stroke-width="1.5"></circle>
              <circle cx="440" cy="15" r="4" fill="#3b82f6" stroke="#ffffff" stroke-width="1.5"></circle>

              <!-- X Labels -->
              <text x="40" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">1984</text>
              <text x="120" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">1994</text>
              <text x="200" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2004</text>
              <text x="280" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2014</text>
              <text x="360" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2024</text>
              <text x="440" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2026</text>
            </svg>
          </div>
        </div>

        <!-- Bar Chart: Academic Performance -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">GSEB Board Result Performance</h3>
            <p class="text-xs text-slate-400">Passing percentage trends (2021 - 2025)</p>
          </div>
          
          <div class="w-full h-64 relative bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/80 p-4">
            <!-- SVG Plotting -->
            <svg viewBox="0 0 500 200" class="w-full h-full text-slate-300 dark:text-slate-800" stroke="currentColor" fill="none">
              <!-- Y Axis lines -->
              <line x1="40" y1="20" x2="480" y2="20" stroke-width="0.5" stroke-dasharray="3,3"></line>
              <line x1="40" y1="70" x2="480" y2="70" stroke-width="0.5" stroke-dasharray="3,3"></line>
              <line x1="40" y1="120" x2="480" y2="120" stroke-width="0.5" stroke-dasharray="3,3"></line>
              <line x1="40" y1="170" x2="480" y2="170" stroke-width="1"></line>

              <!-- Y Labels -->
              <text x="30" y="24" font-size="8" fill="#94a3b8" text-anchor="end" stroke="none">100%</text>
              <text x="30" y="74" font-size="8" fill="#94a3b8" text-anchor="end" stroke="none">75%</text>
              <text x="30" y="124" font-size="8" fill="#94a3b8" text-anchor="end" stroke="none">50%</text>

              <!-- Data Bars (2021: 92%, 2022: 95%, 2023: 97%, 2024: 98%, 2025: 100%) -->
              <!-- X coordinates: 2021: 80, 2022: 160, 2023: 240, 2024: 320, 2025: 400 -->
              <!-- Bar Heights (200px max, base 170, 100% is y=20 (height=150)) -->
              <rect x="70" y="32" width="30" height="138" rx="4" fill="#10b981" stroke="none"></rect>
              <rect x="150" y="27" width="30" height="143" rx="4" fill="#10b981" stroke="none"></rect>
              <rect x="230" y="24" width="30" height="146" rx="4" fill="#10b981" stroke="none"></rect>
              <rect x="310" y="23" width="30" height="147" rx="4" fill="#10b981" stroke="none"></rect>
              <rect x="390" y="20" width="30" height="150" rx="4" fill="#10b981" stroke="none"></rect>

              <!-- Data Values inside/above Bars -->
              <text x="85" y="26" font-size="7" font-weight="bold" fill="#64748b" text-anchor="middle" stroke="none">92%</text>
              <text x="165" y="21" font-size="7" font-weight="bold" fill="#64748b" text-anchor="middle" stroke="none">95%</text>
              <text x="245" y="18" font-size="7" font-weight="bold" fill="#64748b" text-anchor="middle" stroke="none">97%</text>
              <text x="325" y="17" font-size="7" font-weight="bold" fill="#64748b" text-anchor="middle" stroke="none">98%</text>
              <text x="405" y="14" font-size="7" font-weight="bold" fill="#64748b" text-anchor="middle" stroke="none">100%</text>

              <!-- X Labels -->
              <text x="85" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2021</text>
              <text x="165" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2022</text>
              <text x="245" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2023</text>
              <text x="325" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2024</text>
              <text x="405" y="185" font-size="8" fill="#94a3b8" text-anchor="middle" stroke="none">2025</text>
            </svg>
          </div>
        </div>
      </section>

      <!-- Quick Action Panel & Admissions Pending -->
      <section class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Quick Action list -->
        <div class="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 class="text-base font-bold text-slate-900 dark:text-white">Quick Management</h3>
          <div class="grid grid-cols-1 gap-3">
            <a routerLink="/admin/students" class="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/50 text-slate-700 dark:text-slate-200 hover:bg-primary-500 hover:text-white hover:border-primary-500 hover:-translate-x-0.5 transition-all">
              <mat-icon>person_add</mat-icon>
              <span class="text-sm font-semibold">Manage Student Directory</span>
            </a>
            <a routerLink="/admin/teachers" class="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/50 text-slate-700 dark:text-slate-200 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:-translate-x-0.5 transition-all">
              <mat-icon>diversity_3</mat-icon>
              <span class="text-sm font-semibold">Manage Faculty Staff</span>
            </a>
            <a routerLink="/admin/notices" class="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/50 text-slate-700 dark:text-slate-200 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 hover:-translate-x-0.5 transition-all">
              <mat-icon>notification_add</mat-icon>
              <span class="text-sm font-semibold">Publish Notices & Circulars</span>
            </a>
          </div>
        </div>

        <!-- Pending Admissions -->
        <div class="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div class="flex justify-between items-center">
            <h3 class="text-base font-bold text-slate-900 dark:text-white">Recent Admission Requests</h3>
            <a routerLink="/admin/admissions" class="text-xs font-semibold text-primary-500 hover:underline">View All</a>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-850 font-bold text-slate-400">
                  <th class="py-3 px-4">Applicant</th>
                  <th class="py-3 px-4">Class</th>
                  <th class="py-3 px-4">Date</th>
                  <th class="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/50">
                <tr *ngFor="let item of recentAdmissions()" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td class="py-3.5 px-4">
                    <div class="font-bold text-slate-800 dark:text-slate-200">{{ item.studentName }}</div>
                    <div class="text-[10px] text-slate-400">Guardian: {{ item.parentName }}</div>
                  </td>
                  <td class="py-3.5 px-4 font-medium">Class {{ item.className }}</td>
                  <td class="py-3.5 px-4 text-slate-500 font-mono">{{ item.submittedDate }}</td>
                  <td class="py-3.5 px-4 text-center">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500">
                      {{ item.status }}
                    </span>
                  </td>
                </tr>
                <tr *ngIf="recentAdmissions().length === 0">
                  <td colspan="4" class="py-6 text-center text-slate-400">No recent admission applications.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  `
})
export class DashboardComponent implements OnInit {
  private apiService = inject(ApiService);

  statsCards = [
    { label: 'Total Students', value: '0', icon: 'people', color: 'bg-primary-500' },
    { label: 'Total Teachers', value: '0', icon: 'diversity_3', color: 'bg-indigo-500' },
    { label: 'Pending Admissions', value: '0', icon: 'assignment_turned_in', color: 'bg-amber-500' },
    { label: 'Active Notices', value: '0', icon: 'notifications', color: 'bg-emerald-500' }
  ];

  recentAdmissions = signal<AdmissionRequest[]>([]);

  ngOnInit() {
    this.apiService.getStats().subscribe(data => {
      this.statsCards[0].value = data.activeStudents.toString();
      this.statsCards[1].value = data.activeTeachers.toString();
      this.statsCards[2].value = data.pendingAdmissions.toString();
      this.statsCards[3].value = data.activeNotices.toString();
    });

    this.apiService.getAdmissions().subscribe(data => {
      const pending = data.filter(a => a.status === 'Pending').slice(0, 3);
      this.recentAdmissions.set(pending);
    });
  }
}

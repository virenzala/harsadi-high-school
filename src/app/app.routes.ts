import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Public Pages Layout Routes
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/public/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'about',
        loadComponent: () => import('./pages/public/about/about.component').then(m => m.AboutComponent)
      },
      {
        path: 'academics',
        loadComponent: () => import('./pages/public/academics/academics.component').then(m => m.AcademicsComponent)
      },
      {
        path: 'admissions',
        loadComponent: () => import('./pages/public/admissions/admissions.component').then(m => m.AdmissionsComponent)
      },
      {
        path: 'faculty',
        loadComponent: () => import('./pages/public/faculty/faculty.component').then(m => m.FacultyComponent)
      },
      {
        path: 'student-corner',
        loadComponent: () => import('./pages/public/student-corner/student-corner.component').then(m => m.StudentCornerComponent)
      },
      {
        path: 'gallery',
        loadComponent: () => import('./pages/public/gallery/gallery.component').then(m => m.GalleryComponent)
      },
      {
        path: 'news',
        loadComponent: () => import('./pages/public/news/news.component').then(m => m.NewsComponent)
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/public/contact/contact.component').then(m => m.ContactComponent)
      },
      {
        path: 'login',
        loadComponent: () => import('./pages/admin/login/login.component').then(m => m.LoginComponent)
      }
    ]
  },

  // Admin Dashboard Layout Routes
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/admin/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'students',
        loadComponent: () => import('./pages/admin/students/students.component').then(m => m.StudentsComponent)
      },
      {
        path: 'teachers',
        loadComponent: () => import('./pages/admin/teachers/teachers.component').then(m => m.TeachersComponent)
      },
      {
        path: 'admissions',
        loadComponent: () => import('./pages/admin/admissions-mgmt/admissions-mgmt.component').then(m => m.AdmissionsMgmtComponent)
      },
      {
        path: 'results',
        loadComponent: () => import('./pages/admin/results-mgmt/results-mgmt.component').then(m => m.ResultsMgmtComponent)
      },
      {
        path: 'notices',
        loadComponent: () => import('./pages/admin/notices-mgmt/notices-mgmt.component').then(m => m.NoticesMgmtComponent)
      },
      {
        path: 'gallery',
        loadComponent: () => import('./pages/admin/gallery-mgmt/gallery-mgmt.component').then(m => m.GalleryMgmtComponent)
      },
      {
        path: 'cms',
        loadComponent: () => import('./pages/admin/cms/cms.component').then(m => m.CmsComponent)
      }
    ]
  },

  // Fallback Route
  {
    path: '**',
    redirectTo: ''
  }
];

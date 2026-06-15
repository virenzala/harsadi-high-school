import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  
  currentUser = signal<any | null>(null);
  isAuthenticated = signal<boolean>(false);

  constructor() {
    this.checkToken();
  }

  private checkToken() {
    if (isPlatformBrowser(this.platformId)) {
      const token = sessionStorage.getItem('auth_token');
      const user = sessionStorage.getItem('auth_user');
      if (token && user) {
        this.currentUser.set(JSON.parse(user));
        this.isAuthenticated.set(true);
      }
    }
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>('/api/auth/login', { email, password }).pipe(
      tap(response => {
        if (response && response.token) {
          if (isPlatformBrowser(this.platformId)) {
            sessionStorage.setItem('auth_token', response.token);
            sessionStorage.setItem('auth_user', JSON.stringify(response.user));
          }
          this.currentUser.set(response.user);
          this.isAuthenticated.set(true);
        }
      })
    );
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.removeItem('auth_token');
      sessionStorage.removeItem('auth_user');
    }
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }
}

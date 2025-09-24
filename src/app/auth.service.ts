import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'https://localhost:7246/api'; 
  private accessKey = 'token';
  private refreshKey = 'token';

  constructor(private http: HttpClient, private router: Router) {}

  login(user: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, user).pipe(
      tap((res: any) => {
        if (res.accessToken && res.refreshToken) {
          localStorage.setItem(this.accessKey, res.accessToken);
          localStorage.setItem(this.refreshKey, res.refreshToken);
          localStorage.setItem('username', res.username);
        }
      })
    );
  }

  register(user: { fullname: string; username: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.accessKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshKey);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/Login']);
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  refreshToken(): Observable<any> {
    return this.http.post(`${this.apiUrl}/refresh`, {
      token: this.getRefreshToken()
    }).pipe(
      tap((res: any) => {
        if (res.accessToken) {
          localStorage.setItem(this.accessKey, res.accessToken);
        }
      })
    );
  }

  getUserRoles(): string[] {
    const token = this.getAccessToken();
    if (!token) return [];

    try {
      const decoded: any = jwtDecode(token);
      //console.log("Decoded Token:", decoded); 

      const roleClaim = decoded['role'] || decoded['roles'] || decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];

      return roleClaim ? (Array.isArray(roleClaim) ? roleClaim : [roleClaim]) : [];
    } catch (e) {
      console.error('Token decode failed', e);
      return [];
    }
  }

  hasRole(requiredRoles: string[]): boolean {
    const roles = this.getUserRoles();
    return requiredRoles.some(r => roles.includes(r));
  }
}

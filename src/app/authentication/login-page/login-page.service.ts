import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { LoginRequest, LoginResponse, LoginErrorResponse, RegisterRequest, RegisterErrorResponse } from './login-page.model';

@Injectable({
  providedIn: 'root'
})
export class LoginPageService {
  // private apiUrl = 'http://192.168.1.144:8000/login';
  private apiUrl = 'http://192.168.1.203:8000/login';
  private registerUrl = 'http://192.168.1.203:8000/register';
  private readonly TOKEN_KEY = 'access_token';
  private readonly USER_ID_KEY = 'user_id';

  private userId$: BehaviorSubject<number | null> = new BehaviorSubject<number | null>(this.getUserId());
  public currentUserId$: Observable<number | null> = this.userId$.asObservable();

  // Add isAuthenticated$ BehaviorSubject
  private isAuthenticated = new BehaviorSubject<boolean>(this.isLoggedIn());
  public isAuthenticated$ = this.isAuthenticated.asObservable();

  constructor(private http: HttpClient) { }

  private setSession(authResult: LoginResponse): void {
    localStorage.setItem(this.TOKEN_KEY, authResult.access_token);
    if (authResult.user_id !== undefined) {
      localStorage.setItem(this.USER_ID_KEY, String(authResult.user_id));
      this.userId$.next(authResult.user_id);
    } else {
      localStorage.removeItem(this.USER_ID_KEY);
      this.userId$.next(null);
    }
    this.isAuthenticated.next(true); // Update isAuthenticated$
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_ID_KEY);
    this.userId$.next(null);
    this.isAuthenticated.next(false); // Update isAuthenticated$
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getUserId(): number | null {
    const userId = localStorage.getItem(this.USER_ID_KEY);
    return userId ? parseInt(userId, 10) : null;
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  login(credentials: LoginRequest): Observable<LoginResponse | LoginErrorResponse> {
    // Static credentials for testing purposes
    if (credentials.username === 'Levarus' && credentials.password === 'Levarus') {
      const staticResponse: LoginResponse = {
        access_token: 'static-test-token-' + Date.now(),
        token_type: 'Bearer',
        user_id: 999
      };
      
      // Simulate API delay
      return new Observable(observer => {
        setTimeout(() => {
          this.setSession(staticResponse);
          observer.next(staticResponse);
          observer.complete();
        }, 500);
      });
    }

    return this.http.post<LoginResponse | LoginErrorResponse>(this.apiUrl, credentials)
      .pipe(
        tap(response => {
          if ('access_token' in response) {
            this.setSession(response as LoginResponse);
          }
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Login API error:', error);
          return throwError(() => error);
        })
      );
  }

  register(userData: RegisterRequest): Observable<any> {
    return this.http.post<any | RegisterErrorResponse>(this.registerUrl, userData)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Register API error:', error);
          return throwError(() => error);
        })
      );
  }
}

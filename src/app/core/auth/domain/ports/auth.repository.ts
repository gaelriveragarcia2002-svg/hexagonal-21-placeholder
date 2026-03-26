import { Observable } from 'rxjs';
import { AuthUser } from '../models/auth.model';
import { LoginCredentials } from '../models/requests/login-payload.model';

export abstract class AuthRepository {
  abstract login(v: LoginCredentials): Observable<AuthUser>;
  abstract register(): Observable<AuthUser>;
  abstract logout(): Observable<void>;
  abstract getCurrentUser(): Observable<AuthUser | null>;
  abstract refreshToken(): Observable<AuthUser>;
}

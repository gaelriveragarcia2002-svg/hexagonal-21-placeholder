import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthUser } from '@core/auth/domain/models/auth.model';
import { LoginCredentials } from '@core/auth/domain/models/requests/login-payload.model';
import { AuthRepository } from '@core/auth/domain/ports/auth.repository';
import { environment } from '@env/environment.development';
import { map, Observable } from 'rxjs';
import { LoginRequestDTO } from '../dtos/requests/login-request';
import { AuthMapper } from '../mappers/auth.mapper';

@Injectable({
  providedIn: 'root',
})
export class HttpAuthRepository implements AuthRepository {
  // * Inyección de dependencias.
  private readonly _http = inject(HttpClient);

  // * Constantes del servicio.
  public static readonly API_URL = environment.url;

  // * Metodos del servicio.
  public login(v: LoginCredentials): Observable<AuthUser> {
    const payload: LoginRequestDTO = {
      username: v.email,
      password: v.password,
    };

    return this._http.post<any>(HttpAuthRepository.API_URL, payload)
      .pipe(
        map((response) => AuthMapper.toDomain(response))
      );
  }

  register(): Observable<AuthUser> {
    throw new Error('Method not implemented.');
  }
  logout(): Observable<void> {
    throw new Error('Method not implemented.');
  }
  getCurrentUser(): Observable<AuthUser | null> {
    throw new Error('Method not implemented.');
  }
  refreshToken(): Observable<AuthUser> {
    throw new Error('Method not implemented.');
  }
}

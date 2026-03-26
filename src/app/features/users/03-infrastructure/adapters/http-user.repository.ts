import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { ApiResponse } from '@core/common/infrastructure/dtos/api-response.model';
import { User } from '@features/users/01-domain/models/user.model';
import { UserRepository } from '@features/users/01-domain/ports/user.repository';
import { map, Observable } from 'rxjs';
import { UserMapper } from '../mappers/user.mapper';
import { GetAllUsersResponseDTO } from '../dtos/responses/get-all-users-response.dto';
import { CreateUserRequest } from '@features/users/01-domain/models/create-user.model';
import { CreateUserResponseDTO } from '../dtos/responses/create-user-response.dto';

@Injectable()
export class HttpUserRepository implements UserRepository {
  // * Inyeccion de dependencias.
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.tu-empresa.com/v1/users';

  // * Metodos del repositorio.
  public getAllUsers(): Observable<User[]> {
    return this.http
      .get<ApiResponse<GetAllUsersResponseDTO>>(this.apiUrl)
      .pipe(map((response) => response.data.users_list.map((dto) => UserMapper.toDomain(dto))));
  }

  public createUser(v: CreateUserRequest): Observable<User> {
    return this.http
      .post<ApiResponse<CreateUserResponseDTO>>(this.apiUrl, v)
      .pipe(map((response) => UserMapper.toDomain(response.data.usuario)));
  }
}

import { Injectable, inject } from '@angular/core';
import { UseCase } from '@core/common/infrastructure/dtos/use-case.model';
import { User } from '@features/users/01-domain/models/user.model';
import { UserRepository } from '@features/users/01-domain/ports/user.repository';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GetUsersUseCase implements UseCase<User[]> {
  //* Inyeccion de dependencias.
  private readonly userRepository = inject(UserRepository);

  execute(...args: any[]): Observable<User[]> {
    return this.userRepository.getAllUsers();
  }
}

import { Provider } from '@angular/core';
import { UserRepository } from './01-domain/ports/user.repository';
import { HttpUserRepository } from './03-infrastructure/adapters/http-user.repository';
import { GetUsersUseCase } from './02-application/use-cases/get-users.use-case';

export const USERS_PROVIDERS: Provider[] = [
  GetUsersUseCase,
  { provide: UserRepository, useClass: HttpUserRepository },
];

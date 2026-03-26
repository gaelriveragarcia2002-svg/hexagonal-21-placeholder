import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { CreateUserRequest } from '../models/create-user.model';

export abstract class UserRepository {
  abstract getAllUsers(): Observable<User[]>;
  abstract createUser(v: CreateUserRequest): Observable<User>;
}

import { User } from './user.model';

export type CreateUserRequest = Omit<User, 'id'>;

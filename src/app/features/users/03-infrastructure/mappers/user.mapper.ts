import { User } from '@features/users/01-domain/models/user.model';
import { UserDTO } from '../dtos/user.dto';

export class UserMapper {
  public static toDomain(dto: UserDTO): User {
    return {
      id: dto.id_user,
      name: dto.full_name,
      email: dto.email_address,
      role: dto.role_code === 1 ? 'admin' : 'user',
    };
  }
}

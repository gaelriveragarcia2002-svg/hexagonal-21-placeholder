import { AuthUser } from '@core/auth/domain/models/auth.model';
import { LoginResponseDTO } from '../dtos/responses/login-response';

export class AuthMapper {
  static toDomain(dto: LoginResponseDTO): AuthUser {
    return {
      id: dto.id.toString(),
      email: dto.email,
      token: dto.accessToken,
    };
  }
}

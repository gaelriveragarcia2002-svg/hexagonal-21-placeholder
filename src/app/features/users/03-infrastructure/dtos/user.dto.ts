export interface UserDTO {
  id_user: number; // La API devuelve un número, pero tu modelo pide un string
  full_name: string; // Usa snake_case
  email_address: string;
  role_code: number; // 1 para ADMIN, 2 para USER
}

import { Address } from '../types/user';

export interface LoginDTO {
  username: string;
  password: string;
}

export interface RegisterDTO {
 
  seller?: boolean;
  address?: Address;
}

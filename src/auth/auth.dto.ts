import { Address } from '../types/user';

export interface LoginDTO {
  username: string;
  password: string;3
}

export interface RegisterDTO {
  username: string;
  password: string;
  address?: Address;
}

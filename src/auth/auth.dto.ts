import { Address } from '../types/user';



export interface RegisterDTO {
  username: string;
  password: string;
  seller?: boolean;
  address?: Address;
}

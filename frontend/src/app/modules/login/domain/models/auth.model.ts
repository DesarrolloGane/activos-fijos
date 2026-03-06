export interface Credentials {
  username: string;
  password: string;
  remember: boolean;
}

export interface AuthUser {
  id: number;
  username: string;
  nombre: string;
  cargo: string;
  rol: 'ADMIN' | 'USER';
}

export interface MockUser extends AuthUser {
  password: string;
}

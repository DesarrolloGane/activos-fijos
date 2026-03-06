import { MockUser } from '../domain/models/auth.model';

export const USERS_MOCK: MockUser[] = [
  {
    id: 1,
    username: 'admin',
    password: 'admin',
    nombre: 'Christian Hoyos',
    cargo: 'Administrador',
    rol: 'ADMIN'
  },
  {
    id: 2,
    username: 'usuario',
    password: '1234',
    nombre: 'Juan Usuario',
    cargo: 'Analista',
    rol: 'USER'
  }
];

import { Injectable, computed, signal } from '@angular/core';
import { Observable, delay, map, of } from 'rxjs';

import { AuthUser, Credentials, MockUser } from '../models/auth.model';
import { USERS_MOCK } from '../../mocks/users.mock';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _currentUser = signal<AuthUser | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  login(credentials: Credentials): Observable<AuthUser> {
    return of(USERS_MOCK).pipe(
      delay(1000),
      map((users: MockUser[]) => {
        const found = users.find(
          u => u.username === credentials.username && u.password === credentials.password
        );

        if (!found) {
          throw new Error('Usuario o contraseña incorrectos');
        }

        const authUser: AuthUser = {
          id: found.id,
          username: found.username,
          nombre: found.nombre,
          cargo: found.cargo,
          rol: found.rol
        };

        this._currentUser.set(authUser);
        return authUser;
      })
    );
  }

  logout(): void {
    this._currentUser.set(null);
  }
}

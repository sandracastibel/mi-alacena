import { Injectable, inject } from '@angular/core';

import {
  Auth,
  authState,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from '@angular/fire/auth';

import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);
  private auth = inject(Auth);

  // Observar el estado de autenticación
  authState$: Observable<any> = authState(this.auth);

  // Registrar un usuario y guardar su nombre
  async register(name: string, email: string, password: string) {
    const credential = await createUserWithEmailAndPassword(this.auth, email, password);

    await updateProfile(credential.user, {
      displayName: name,
    });

    await credential.user.reload();

    console.log('Nombre guardado:', credential.user.displayName);

    return credential;
  }

  // Iniciar sesión
  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  // Cerrar sesión
  async logout() {
    await signOut(this.auth);
    await this.router.navigate(['/login']);
  }
}

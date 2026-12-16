import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';

import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
} from '@angular/fire/firestore';

import { Auth } from '@angular/fire/auth';
import { Observable } from 'rxjs';

export interface SpaceItem {
  id?: string;
  name: string;
  description: string;
  icon: string;
}

@Injectable({
  providedIn: 'root',
})
export class SpacesService {
  private firestore = inject(Firestore);
  private auth = inject(Auth);
  private injector = inject(Injector);

  private getSpacesCollection() {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error('Debes iniciar sesión para acceder a los espacios.');
    }

    return collection(this.firestore, 'users', user.uid, 'spaces');
  }

  getSpaces(): Observable<SpaceItem[]> {
    return runInInjectionContext(this.injector, () =>
      collectionData(this.getSpacesCollection(), {
        idField: 'id',
      }),
    ) as Observable<SpaceItem[]>;
  }

  addSpace(space: SpaceItem) {
    return addDoc(this.getSpacesCollection(), space);
  }

  updateSpace(id: string, space: Partial<SpaceItem>) {
    const spaceDocument = doc(this.getSpacesCollection(), id);

    return updateDoc(spaceDocument, space);
  }

  deleteSpace(id: string) {
    const spaceDocument = doc(this.getSpacesCollection(), id);

    return deleteDoc(spaceDocument);
  }
}

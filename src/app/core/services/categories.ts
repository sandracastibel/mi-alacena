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

export interface CategoryItem {
  id?: string;
  name: string;
  description: string;
  icon: string;
}

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private firestore = inject(Firestore);
  private auth = inject(Auth);
  private injector = inject(Injector);

  // Obtener la colección del usuario autenticado
  private getCategoriesCollection() {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error('Debes iniciar sesión para acceder a las categorías.');
    }

    return collection(this.firestore, 'users', user.uid, 'categories');
  }

  // Consultar categorías
  getCategories(): Observable<CategoryItem[]> {
    return runInInjectionContext(this.injector, () =>
      collectionData(this.getCategoriesCollection(), {
        idField: 'id',
      }),
    ) as Observable<CategoryItem[]>;
  }

  // Agregar categoría
  addCategory(category: CategoryItem) {
    return addDoc(this.getCategoriesCollection(), category);
  }

  // Actualizar categoría
  updateCategory(id: string, category: Partial<CategoryItem>) {
    const categoryDocument = doc(this.getCategoriesCollection(), id);

    return updateDoc(categoryDocument, category);
  }

  // Eliminar categoría
  deleteCategory(id: string) {
    const categoryDocument = doc(this.getCategoriesCollection(), id);

    return deleteDoc(categoryDocument);
  }
}

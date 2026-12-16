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

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  purchased: boolean;
  purchasedAt: string | null;
  addedToInventory: boolean;
}

export interface ShoppingListItem {
  id?: string;
  name: string;
  items: ShoppingItem[];
  status: 'active' | 'completed';
  createdAt: string;
  completedAt: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class ShoppingListService {
  private firestore = inject(Firestore);
  private auth = inject(Auth);
  private injector = inject(Injector);

  // Obtener la colección del usuario autenticado
  private getShoppingListsCollection() {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error('Debes iniciar sesión para acceder a tus listas.');
    }

    return collection(this.firestore, 'users', user.uid, 'shoppingLists');
  }

  // Consultar listas de compras
  getShoppingLists(): Observable<ShoppingListItem[]> {
    return runInInjectionContext(this.injector, () =>
      collectionData(this.getShoppingListsCollection(), {
        idField: 'id',
      }),
    ) as Observable<ShoppingListItem[]>;
  }

  // Crear una lista
  addShoppingList(name: string) {
    const newList: ShoppingListItem = {
      name,
      items: [],
      status: 'active',
      createdAt: new Date().toISOString(),
      completedAt: null,
    };

    return addDoc(this.getShoppingListsCollection(), newList);
  }

  // Actualizar una lista
  updateShoppingList(id: string, data: Partial<ShoppingListItem>) {
    const listDocument = doc(this.getShoppingListsCollection(), id);

    return updateDoc(listDocument, data);
  }

  // Eliminar una lista
  deleteShoppingList(id: string) {
    const listDocument = doc(this.getShoppingListsCollection(), id);

    return deleteDoc(listDocument);
  }
}

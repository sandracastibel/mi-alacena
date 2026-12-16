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

export interface InventoryItem {
  id?: string;
  name: string;
  category: string;
  quantity: number;
  location: string;
  expirationDate: string;
}

@Injectable({
  providedIn: 'root',
})
export class Inventory {
  private firestore = inject(Firestore);
  private auth = inject(Auth);
  private injector = inject(Injector);

  // Obtener la colección del usuario autenticado
  private getProductsCollection() {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error('Debes iniciar sesión para acceder al inventario.');
    }

    return collection(this.firestore, 'users', user.uid, 'products');
  }

  // Consultar productos
  getProducts(): Observable<InventoryItem[]> {
    return runInInjectionContext(this.injector, () =>
      collectionData(this.getProductsCollection(), {
        idField: 'id',
      }),
    ) as Observable<InventoryItem[]>;
  }

  // Agregar producto
  addProduct(product: InventoryItem) {
    return addDoc(this.getProductsCollection(), product);
  }

  // Actualizar producto
  updateProduct(id: string, product: Partial<InventoryItem>) {
    const productDocument = doc(this.getProductsCollection(), id);

    return updateDoc(productDocument, product);
  }

  // Eliminar producto
  deleteProduct(id: string) {
    const productDocument = doc(this.getProductsCollection(), id);

    return deleteDoc(productDocument);
  }
}

import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';

import { Inventory as InventoryService } from '../../core/services/inventory';
import { SpacesService } from '../../core/services/spaces';
import { ShoppingListService } from '../../core/services/shopping-list';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private inventoryService = inject(InventoryService);
  private spacesService = inject(SpacesService);
  private shoppingListService = inject(ShoppingListService);
  private cdr = inject(ChangeDetectorRef);

  totalProducts = 0;
  totalSpaces = 0;
  expiringProducts = 0;
  pendingLists = 0;

  ngOnInit() {
    this.inventoryService.getProducts().subscribe({
      next: (products) => {
        this.totalProducts = products.length;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        this.expiringProducts = products.filter((product) => {
          if (!product.expirationDate) {
            return false;
          }

          const expiration = new Date(`${product.expirationDate}T00:00:00`);

          const difference = Math.ceil(
            (expiration.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
          );

          return difference >= 0 && difference <= 7;
        }).length;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al consultar los productos:', error);
      },
    });

    this.spacesService.getSpaces().subscribe({
      next: (spaces) => {
        this.totalSpaces = 9 + spaces.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al consultar los espacios:', error);
      },
    });

    this.shoppingListService.getShoppingLists().subscribe({
      next: (lists) => {
        this.pendingLists = lists.filter((list) => list.status === 'active').length;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al consultar las listas:', error);
      },
    });
  }
}

import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Inventory as InventoryService } from '../../core/services/inventory';
import { CategoriesService, CategoryItem } from '../../core/services/categories';
import { SpacesService, SpaceItem } from '../../core/services/spaces';

import {
  ShoppingListService,
  ShoppingListItem,
  ShoppingItem,
} from '../../core/services/shopping-list';

@Component({
  selector: 'app-shopping-list',
  imports: [FormsModule, DatePipe],
  templateUrl: './shopping-list.html',
  styleUrl: './shopping-list.css',
})
export class ShoppingList implements OnInit {
  private shoppingListService = inject(ShoppingListService);
  private cdr = inject(ChangeDetectorRef);
  private inventoryService = inject(InventoryService);
  private categoriesService = inject(CategoriesService);
  private spacesService = inject(SpacesService);

  categories: CategoryItem[] = [];
  spaces: SpaceItem[] = [];
  addingToInventoryItemId: string | null = null;

  inventoryCategory = '';
  inventoryLocation = '';
  inventoryExpirationDate = '';

  lists: ShoppingListItem[] = [];

  newListName = '';
  newItemName = '';
  newItemQuantity = 1;
  editingItemId: string | null = null;

  selectedListId: string | null = null;

  ngOnInit() {
    this.shoppingListService.getShoppingLists().subscribe({
      next: (lists) => {
        this.lists = lists;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al consultar las listas:', error);
      },
    });
    this.categoriesService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error al consultar las categorías:', error);
      },
    });

    this.spacesService.getSpaces().subscribe({
      next: (spaces) => {
        this.spaces = spaces;
      },
      error: (error) => {
        console.error('Error al consultar los espacios:', error);
      },
    });
  }

  // Obtener la lista seleccionada
  get selectedList() {
    return this.lists.find((list) => list.id === this.selectedListId);
  }

  // Crear una lista
  async addList() {
    const name = this.newListName.trim();

    if (!name) {
      return;
    }

    try {
      const result = await this.shoppingListService.addShoppingList(name);

      this.selectedListId = result.id;
      this.newListName = '';
    } catch (error) {
      console.error('Error al crear la lista:', error);
    }
  }

  // Agregar un producto a la lista
  async addItem() {
    const list = this.selectedList;
    const name = this.newItemName.trim();

    if (!list || !name || this.newItemQuantity < 1) {
      return;
    }

    const newItem: ShoppingItem = {
      id: crypto.randomUUID(),
      name,
      quantity: this.newItemQuantity,
      purchased: false,
      purchasedAt: null,
      addedToInventory: false,
    };

    const updatedItems = [...list.items, newItem];

    try {
      await this.shoppingListService.updateShoppingList(list.id!, {
        items: updatedItems,
      });

      this.newItemName = '';
      this.newItemQuantity = 1;
    } catch (error) {
      console.error('Error al agregar el producto:', error);
    }
  }

  openInventoryForm(item: ShoppingItem) {
    this.addingToInventoryItemId = item.id;

    this.inventoryCategory = '';
    this.inventoryLocation = '';
    this.inventoryExpirationDate = '';
  }

  cancelInventoryForm() {
    this.addingToInventoryItemId = null;

    this.inventoryCategory = '';
    this.inventoryLocation = '';
    this.inventoryExpirationDate = '';
  }

  async addToInventory(item: ShoppingItem) {
    const list = this.selectedList;

    if (
      !list ||
      !item.purchased ||
      item.addedToInventory ||
      !this.inventoryCategory ||
      !this.inventoryLocation
    ) {
      return;
    }

    try {
      await this.inventoryService.addProduct({
        name: item.name,
        category: this.inventoryCategory,
        quantity: item.quantity,
        location: this.inventoryLocation,
        expirationDate: this.inventoryExpirationDate,
      });

      const updatedItems = list.items.map((currentItem) =>
        currentItem.id === item.id ? { ...currentItem, addedToInventory: true } : currentItem,
      );

      await this.shoppingListService.updateShoppingList(list.id!, {
        items: updatedItems,
      });

      this.cancelInventoryForm();
    } catch (error) {
      console.error('Error al agregar el producto al inventario:', error);
    }
  }

  // Preparar un producto para editarlo
  editItem(item: ShoppingItem) {
    this.editingItemId = item.id;
    this.newItemName = item.name;
    this.newItemQuantity = item.quantity;
  }

  // Cancelar edición
  cancelEditItem() {
    this.editingItemId = null;
    this.newItemName = '';
    this.newItemQuantity = 1;
  }

  // Guardar cambios del producto
  async updateItem() {
    const list = this.selectedList;
    const name = this.newItemName.trim();

    if (!list || !this.editingItemId || !name || this.newItemQuantity < 1) {
      return;
    }

    const updatedItems = list.items.map((item) =>
      item.id === this.editingItemId
        ? {
            ...item,
            name,
            quantity: this.newItemQuantity,
          }
        : item,
    );

    try {
      await this.shoppingListService.updateShoppingList(list.id!, {
        items: updatedItems,
      });

      this.cancelEditItem();
    } catch (error) {
      console.error('Error al editar el producto:', error);
    }
  }

  // Marcar o desmarcar un producto como comprado
  async togglePurchased(item: ShoppingItem) {
    const list = this.selectedList;

    if (!list) {
      return;
    }

    const updatedItems = list.items.map((currentItem) =>
      currentItem.id === item.id
        ? {
            ...currentItem,
            purchased: !currentItem.purchased,
            purchasedAt: !currentItem.purchased ? new Date().toISOString() : null,
          }
        : currentItem,
    );

    try {
      await this.shoppingListService.updateShoppingList(list.id!, {
        items: updatedItems,
      });
    } catch (error) {
      console.error('Error al actualizar el producto:', error);
    }
  }

  // Eliminar un producto de la lista
  async deleteItem(itemId: string) {
    const list = this.selectedList;

    if (!list) {
      return;
    }

    const updatedItems = list.items.filter((item) => item.id !== itemId);

    try {
      await this.shoppingListService.updateShoppingList(list.id!, {
        items: updatedItems,
      });
    } catch (error) {
      console.error('Error al eliminar el producto:', error);
    }
  }

  // Completar una lista
  async completeList() {
    const list = this.selectedList;

    if (!list || list.items.length === 0) {
      return;
    }

    if (!list.items.every((item) => item.purchased)) {
      return;
    }

    try {
      await this.shoppingListService.updateShoppingList(list.id!, {
        status: 'completed',
        completedAt: new Date().toISOString(),
      });

      this.selectedListId = null;
    } catch (error) {
      console.error('Error al completar la lista:', error);
    }
  }

  // Eliminar una lista
  async deleteList(listId: string) {
    try {
      await this.shoppingListService.deleteShoppingList(listId);

      if (this.selectedListId === listId) {
        this.selectedListId = null;
      }
    } catch (error) {
      console.error('Error al eliminar la lista:', error);
    }
  }

  // Volver a las listas
  backToLists() {
    this.selectedListId = null;
  }
}

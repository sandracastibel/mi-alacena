import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common';

import { ShoppingListService, ShoppingListItem } from '../../core/services/shopping-list';

@Component({
  selector: 'app-history',
  imports: [DatePipe],
  templateUrl: './history.html',
  styleUrl: './history.css',
})
export class History implements OnInit {
  private shoppingListService = inject(ShoppingListService);
  private cdr = inject(ChangeDetectorRef);

  completedLists: ShoppingListItem[] = [];

  ngOnInit() {
    this.shoppingListService.getShoppingLists().subscribe({
      next: (lists) => {
        this.completedLists = lists.filter((list) => list.status === 'completed');

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al consultar el historial:', error);
      },
    });
  }
}

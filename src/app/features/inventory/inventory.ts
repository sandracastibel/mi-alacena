import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { Inventory as InventoryService } from '../../core/services/inventory';
import { CategoriesService, CategoryItem } from '../../core/services/categories';
import { SpacesService, SpaceItem } from '../../core/services/spaces';

@Component({
  selector: 'app-inventory',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
})
export class Inventory implements OnInit {
  private fb = inject(FormBuilder);
  private inventoryService = inject(InventoryService);
  private cdr = inject(ChangeDetectorRef);
  private categoriesService = inject(CategoriesService);
  private spacesService = inject(SpacesService);
  categories: CategoryItem[] = [];
  spaces: SpaceItem[] = [];
  products: any[] = [];
  searchTerm = '';
  categoryFilter = '';
  locationFilter = '';
  expirationFilter = '';
  editingProductId: string | null = null;

  ngOnInit() {
    this.inventoryService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al consultar los productos:', error);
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

  get filteredProducts() {
    return this.products.filter((product) => {
      const matchesName = product.name.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesCategory = !this.categoryFilter || product.category === this.categoryFilter;

      const matchesLocation = !this.locationFilter || product.location === this.locationFilter;

      const matchesExpiration =
        !this.expirationFilter ||
        this.getExpirationStatus(product.expirationDate) === this.expirationFilter;

      return matchesName && matchesCategory && matchesLocation && matchesExpiration;
    });
  }

  get expiredCount() {
    return this.products.filter(
      (product) => this.getExpirationStatus(product.expirationDate) === 'Vencido',
    ).length;
  }

  get expiringCount() {
    return this.products.filter(
      (product) => this.getExpirationStatus(product.expirationDate) === 'Próximo a vencer',
    ).length;
  }

  getExpirationStatus(expirationDate: string): string {
    if (!expirationDate) {
      return 'Sin fecha';
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiration = new Date(`${expirationDate}T00:00:00`);
    const difference = Math.ceil((expiration.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (difference < 0) {
      return 'Vencido';
    }

    if (difference <= 7) {
      return 'Próximo a vencer';
    }

    return 'Vigente';
  }

  productForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    category: ['', Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    location: ['', Validators.required],
    expirationDate: [''],
  });

  showForm = false;

  openForm() {
    this.showForm = true;
  }

  editProduct(product: any) {
    this.editingProductId = product.id;
    this.showForm = true;

    this.productForm.patchValue({
      name: product.name,
      category: product.category,
      quantity: product.quantity,
      location: product.location,
      expirationDate: product.expirationDate,
    });
  }

  closeForm() {
    this.showForm = false;
    this.editingProductId = null;
    this.productForm.reset({
      name: '',
      category: '',
      quantity: 1,
      location: '',
      expirationDate: '',
    });
  }
  async saveProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    try {
      const product = this.productForm.getRawValue();

      if (this.editingProductId) {
        await this.inventoryService.updateProduct(this.editingProductId, product);
      } else {
        await this.inventoryService.addProduct(product);
      }

      this.closeForm();
    } catch (error) {
      console.error('Error al guardar el producto:', error);
    }
  }
  async deleteProduct(id: string) {
    try {
      await this.inventoryService.deleteProduct(id);
    } catch (error) {
      console.error('Error al eliminar el producto:', error);
    }
  }
}

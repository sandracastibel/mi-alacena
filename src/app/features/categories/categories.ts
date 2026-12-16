import { Component, inject, OnInit, Injector, runInInjectionContext, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { CategoriesService, CategoryItem } from '../../core/services/categories';

interface CategoryDisplay extends CategoryItem {
  isDefault: boolean;
}

@Component({
  selector: 'app-categories',
  imports: [ReactiveFormsModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  private fb = inject(FormBuilder);
  private injector = inject(Injector);
  private categoriesService = inject(CategoriesService);

  defaultCategories: CategoryDisplay[] = [
    {
      id: 'default-despensa',
      name: 'Despensa',
      description: 'Alimentos y productos básicos del hogar.',
      icon: 'jar',
      isDefault: true,
    },
    {
      id: 'default-lacteos',
      name: 'Lácteos',
      description: 'Leche, quesos, yogures y derivados.',
      icon: 'milk',
      isDefault: true,
    },
    {
      id: 'default-frutas',
      name: 'Frutas y verduras',
      description: 'Frutas, verduras y productos frescos.',
      icon: 'fruit',
      isDefault: true,
    },
    {
      id: 'default-limpieza',
      name: 'Limpieza',
      description: 'Productos para la limpieza del hogar.',
      icon: 'cleaning',
      isDefault: true,
    },
    {
      id: 'default-higiene',
      name: 'Higiene personal',
      description: 'Productos para el cuidado personal.',
      icon: 'hygiene',
      isDefault: true,
    },
    {
      id: 'default-otros',
      name: 'Otros',
      description: 'Productos que no pertenecen a otra categoría.',
      icon: 'box',
      isDefault: true,
    },
  ];

  categories = signal<CategoryDisplay[]>([]);

  showForm = false;
  editingCategoryId: string | null = null;
  errorMessage = '';

  categoryForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', Validators.required],
    icon: ['jar', Validators.required],
  });

  ngOnInit() {
    runInInjectionContext(this.injector, () => {
      this.categoriesService.getCategories().subscribe({
        next: (categories) => {
          const customCategories = categories.map((category) => ({
            ...category,
            isDefault: false,
          }));

          this.categories.set([...this.defaultCategories, ...customCategories]);
        },
        error: (error) => {
          console.error('Error al consultar las categorías:', error);
        },
      });
    });
  }

  openForm() {
    this.errorMessage = '';
    this.editingCategoryId = null;

    this.categoryForm.reset({
      name: '',
      description: '',
      icon: 'jar',
    });

    this.showForm = true;
  }

  editCategory(category: CategoryDisplay) {
    if (category.isDefault) {
      return;
    }

    this.errorMessage = '';
    this.editingCategoryId = category.id!;

    this.categoryForm.patchValue({
      name: category.name,
      description: category.description,
      icon: category.icon,
    });

    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingCategoryId = null;
    this.errorMessage = '';

    this.categoryForm.reset({
      name: '',
      description: '',
      icon: 'jar',
    });
  }

  async saveCategory() {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    const category = this.categoryForm.getRawValue();

    const duplicated = this.categories().some(
      (item) =>
        item.name.trim().toLowerCase() === category.name.trim().toLowerCase() &&
        item.id !== this.editingCategoryId,
    );

    if (duplicated) {
      this.errorMessage = 'Ya existe una categoría con ese nombre.';
      return;
    }

    try {
      if (this.editingCategoryId) {
        await this.categoriesService.updateCategory(this.editingCategoryId, category);
      } else {
        await this.categoriesService.addCategory(category);
      }

      this.closeForm();
    } catch (error) {
      console.error('Error al guardar la categoría:', error);
      this.errorMessage = 'No fue posible guardar la categoría.';
    }
  }

  async deleteCategory(category: CategoryDisplay) {
    if (category.isDefault) {
      return;
    }

    if (!confirm('¿Estás segura de que deseas eliminar esta categoría?')) {
      return;
    }

    try {
      await this.categoriesService.deleteCategory(category.id!);
    } catch (error) {
      console.error('Error al eliminar la categoría:', error);
    }
  }
}

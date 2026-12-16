import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SpacesService, SpaceItem } from '../../core/services/spaces';
interface SpaceDisplay extends SpaceItem {
  isDefault: boolean;
}

@Component({
  selector: 'app-spaces',
  imports: [ReactiveFormsModule],
  templateUrl: './spaces.html',
  styleUrl: './spaces.css',
})
export class Spaces implements OnInit {
  private spacesService = inject(SpacesService);
  private cdr = inject(ChangeDetectorRef);
  private fb = inject(FormBuilder);

  spaceForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', Validators.required],
    icon: ['box', Validators.required],
  });

  showForm = false;
  editingSpaceId: string | null = null;
  errorMessage = '';

  defaultSpaces: SpaceDisplay[] = [
    {
      id: 'default-cocina',
      name: 'Cocina',
      description: 'Espacio para organizar los productos y utensilios de cocina.',
      icon: 'kitchen',
      isDefault: true,
    },
    {
      id: 'default-despensa',
      name: 'Despensa',
      description: 'Alimentos y productos básicos del hogar.',
      icon: 'pantry',
      isDefault: true,
    },
    {
      id: 'default-refrigerador',
      name: 'Refrigerador',
      description: 'Alimentos y bebidas que necesitan refrigeración.',
      icon: 'fridge',
      isDefault: true,
    },
    {
      id: 'default-congelador',
      name: 'Congelador',
      description: 'Productos que necesitan mantenerse congelados.',
      icon: 'freezer',
      isDefault: true,
    },
    {
      id: 'default-bano',
      name: 'Baño',
      description: 'Productos de higiene y cuidado personal.',
      icon: 'bathroom',
      isDefault: true,
    },
    {
      id: 'default-lavanderia',
      name: 'Lavandería',
      description: 'Productos para lavar y cuidar la ropa.',
      icon: 'laundry',
      isDefault: true,
    },
    {
      id: 'default-dormitorio',
      name: 'Dormitorio',
      description: 'Artículos y objetos del dormitorio.',
      icon: 'bedroom',
      isDefault: true,
    },
    {
      id: 'default-sala',
      name: 'Sala',
      description: 'Objetos y artículos de uso común.',
      icon: 'living-room',
      isDefault: true,
    },
    {
      id: 'default-otros',
      name: 'Otros',
      description: 'Espacios que no pertenecen a otra categoría.',
      icon: 'box',
      isDefault: true,
    },
  ];

  spaces: SpaceDisplay[] = [];

  openForm() {
    this.errorMessage = '';
    this.editingSpaceId = null;

    this.spaceForm.reset({
      name: '',
      description: '',
      icon: 'box',
    });

    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingSpaceId = null;
    this.errorMessage = '';

    this.spaceForm.reset({
      name: '',
      description: '',
      icon: 'box',
    });
  }

  async saveSpace() {
    if (this.spaceForm.invalid) {
      this.spaceForm.markAllAsTouched();
      return;
    }

    const space = this.spaceForm.getRawValue();

    const duplicated = this.spaces.some(
      (item) =>
        item.name.trim().toLowerCase() === space.name.trim().toLowerCase() &&
        item.id !== this.editingSpaceId,
    );

    if (duplicated) {
      this.errorMessage = 'Ya existe un espacio con ese nombre.';
      return;
    }

    try {
      if (this.editingSpaceId) {
        await this.spacesService.updateSpace(this.editingSpaceId, space);
      } else {
        await this.spacesService.addSpace(space);
      }

      this.closeForm();
    } catch (error) {
      console.error('Error al guardar el espacio:', error);
      this.errorMessage = 'No fue posible guardar el espacio.';
    }
  }

  editSpace(space: SpaceDisplay) {
    if (space.isDefault) {
      return;
    }

    this.errorMessage = '';
    this.editingSpaceId = space.id!;

    this.spaceForm.patchValue({
      name: space.name,
      description: space.description,
      icon: space.icon,
    });

    this.showForm = true;
  }

  async deleteSpace(space: SpaceDisplay) {
    if (space.isDefault) {
      return;
    }

    if (!confirm('¿Estás segura de que deseas eliminar este espacio?')) {
      return;
    }

    try {
      await this.spacesService.deleteSpace(space.id!);
    } catch (error) {
      console.error('Error al eliminar el espacio:', error);
    }
  }

  ngOnInit(): void {
    this.spacesService.getSpaces().subscribe({
      next: (spaces) => {
        const customSpaces = spaces.map((space) => ({
          ...space,
          isDefault: false,
        }));

        this.spaces = [...this.defaultSpaces, ...customSpaces];
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al consultar los espacios:', error);
      },
    });
  }
}

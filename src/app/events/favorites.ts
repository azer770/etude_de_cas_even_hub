import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Favorites {
  private readonly selectedIds = signal<ReadonlySet<number>>(new Set());

  readonly ids = this.selectedIds.asReadonly();
  readonly count = computed(() => this.ids().size);

  toggle(id: number): void {
    this.selectedIds.update((current) => {
      const next = new Set(current);
      if (!next.delete(id)) {
        next.add(id);
      }
      return next;
    });
  }
}

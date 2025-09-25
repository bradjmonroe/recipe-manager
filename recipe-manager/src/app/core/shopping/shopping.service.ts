import { Injectable, signal } from '@angular/core';
import { ShoppingItem } from '../../models';

@Injectable({ providedIn: 'root' })
export class ShoppingService {
  readonly items = signal<ShoppingItem[]>([]);

  addMany(newItems: ShoppingItem[]) {
    const map = new Map<number, ShoppingItem>();
    for (const it of [...this.items(), ...newItems]) {
      const prev = map.get(it.ingredientId);
      map.set(
        it.ingredientId,
        prev
          ? { ...prev, quantity: prev.quantity + it.quantity }
          : { ...it }
      );
    }
    this.items.set([...map.values()]);
  }

  remove(ingredientId: number) {
    this.items.set(this.items().filter(i => i.ingredientId !== ingredientId));
  }

  clear() {
    this.items.set([]);
  }
}

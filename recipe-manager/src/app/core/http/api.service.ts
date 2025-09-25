import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Ingredient, PantryItem, Recipe } from '../../models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  base = 'http://localhost:3000';

  ingredients = signal<Ingredient[] | null>(null);
  pantry      = signal<PantryItem[] | null>(null);
  recipes     = signal<Recipe[] | null>(null);

  async loadAll() {
    const [ing, pan, rec] = await Promise.all([
      this.http.get<Ingredient[]>(`${this.base}/ingredients`).toPromise(),
      this.http.get<PantryItem[]>(`${this.base}/pantry`).toPromise(),
      this.http.get<Recipe[]>(`${this.base}/recipes`).toPromise(),
    ]);
    this.ingredients.set(ing ?? []);
    this.pantry.set(pan ?? []);
    this.recipes.set(rec ?? []);
  }

  upsertRecipe(r: Recipe) {
    return r.id
      ? this.http.put<Recipe>(`${this.base}/recipes/${r.id}`, r)
      : this.http.post<Recipe>(`${this.base}/recipes`, r);
  }

  updatePantry(item: PantryItem) {
    return this.http.put<PantryItem>(`${this.base}/pantry/${item.id}`, item);
  }
}

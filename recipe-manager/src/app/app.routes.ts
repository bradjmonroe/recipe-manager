import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'recipes', pathMatch: 'full' },
  {
    path: 'recipes',
    loadComponent: () => import('./features/recipes/recipes-index')
      .then(m => m.RecipesIndex)
  },
  {
    path: 'recipes/:id',
    loadComponent: () => import('./features/recipes/recipes-detail')
      .then(m => m.RecipesDetail)
  },
  {
    path: 'pantry',
    loadComponent: () => import('./features/pantry/pantry-index')
      .then(m => m.PantryIndex)
  },
  {
    path: 'shopping',
    loadComponent: () => import('./features/shopping/shopping-index')
      .then(m => m.ShoppingIndex)
  },
  { path: '**', redirectTo: 'recipes' }
];

export interface Ingredient {
  id?: number;
  name: string;
  unit: 'g' | 'ml' | 'pcs';
  unitCost: number;
  caloriesPerUnit?: number;
  proteinPerUnit?: number;
  carbsPerUnit?: number;
  fatPerUnit?: number;
}

export interface PantryItem {
 id?: number;
 ingredientId: number;
 quantity: number;
}

export interface RecipeIngredient {
  ingredientId: number;
  quantity: number;
}

export interface Recipe {
  id?: number;
  name: string;
  photoUrl?: string;
  steps: string[];
  ingredients: RecipeIngredient[];
  tags?: string[];
}

export interface ShoppingItem {
  ingredientId: number;
  name: string;
  quantity: number;
  unit: 'g' | 'ml' | 'pcs';
}

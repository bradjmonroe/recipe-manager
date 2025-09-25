import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormArray,
  FormControl,
  FormGroup,
  Validators
} from '@angular/forms';
import { CommonModule, Location  } from '@angular/common';
import { ApiService } from '../../core/http/api.service';
import { Recipe } from '../../models';

@Component({
  selector: 'app-recipes-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './recipes-detail.html',
  styleUrls: ['./recipes-detail.scss']
})
export class RecipesDetail implements OnInit {
  constructor(private location: Location) {}
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  api = inject(ApiService);

  form!: FormGroup;

  ngOnInit() {
    const raw = this.route.snapshot.paramMap.get('id');
    const id = raw ? Number(raw) : NaN;
    const finish = () => this.initForm(id);
    if (!this.api.recipes()) this.api.loadAll().then(finish); else finish();
  }

  initForm(id: number) {
  const existing = (this.api.recipes() ?? []).find(x => x.id === id);

  const r: Recipe = existing ?? {
    name: '',
    steps: [''],
    ingredients: [{ ingredientId: 0, quantity: 0 }],
    tags: []
  };

  this.form = this.fb.group({
    id: [r.id],
    name: [r.name, Validators.required],
    ingredients: this.fb.array(
      r.ingredients.map(ri =>
        this.fb.group({
          ingredientId: [ri.ingredientId, Validators.required],
          quantity: [ri.quantity, [Validators.required, Validators.min(0.01)]]
        })
      )
    ),
    steps: this.fb.array(r.steps.map(s => new FormControl(s, Validators.required)))
  });
}

  ingArray() { return this.form.get('ingredients') as FormArray; }
  stepsArray() { return this.form.get('steps') as FormArray; }

  addIng() {
    this.ingArray().push(
      this.fb.group({
        ingredientId: ['', Validators.required],
        quantity: [0, [Validators.required, Validators.min(0.01)]]
      })
    );
  }
  removeIng(i: number) { this.ingArray().removeAt(i); }

  addStep() { this.stepsArray().push(new FormControl('', Validators.required)); }
  removeStep(i: number) { this.stepsArray().removeAt(i); }

  calcCost(): number {
    const ings = this.api.ingredients() ?? [];
    return this.ingArray().value.reduce((sum: number, row: any) => {
      const ing = ings.find(i => i.id === Number(row.ingredientId));
      return sum + (ing ? ing.unitCost * Number(row.quantity || 0) : 0);
    }, 0);
  }

  save() {
    if (this.form.invalid) return;
    this.api.upsertRecipe(this.form.value).subscribe(() => history.back());
  }

  cancel() {
    this.location.back();
  }
}

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/http/api.service';


@Component({
  selector: 'app-recipes-index',
  imports: [RouterLink, FormsModule],
  templateUrl: './recipes-index.html',
  styleUrl: './recipes-index.scss'
})
export class RecipesIndex {
  api = inject(ApiService);
  term = '';

  constructor() {
    if (!this.api.recipes()) this.api.loadAll();
  }

  filtered() {
    const t = this.term.toLowerCase();
    return (this.api.recipes() ?? []).filter(r => r.name.toLowerCase().includes(t));
  }
}

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipesIndex } from './recipes-index';

describe('RecipesIndex', () => {
  let component: RecipesIndex;
  let fixture: ComponentFixture<RecipesIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipesIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipesIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

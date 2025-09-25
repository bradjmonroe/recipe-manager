import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantryIndex } from './pantry-index';

describe('PantryIndex', () => {
  let component: PantryIndex;
  let fixture: ComponentFixture<PantryIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantryIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantryIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingIndex } from './shopping-index';

describe('ShoppingIndex', () => {
  let component: ShoppingIndex;
  let fixture: ComponentFixture<ShoppingIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoppingIndex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

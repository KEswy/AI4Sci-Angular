import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModernProductDetailsComponent } from './modern-product-details.component';

describe('ModernProductDetailsComponent', () => {
  let component: ModernProductDetailsComponent;
  let fixture: ComponentFixture<ModernProductDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModernProductDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ModernProductDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDetailsComponent } from './product-details.component';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../../Services/product/product.service';
import { of } from 'rxjs';
import { Product } from '../../../../Models/Product/Product.model';
import { RouterTestingModule } from '@angular/router/testing';

describe('ProductDetailsComponent', () => {
  let component: ProductDetailsComponent;
  let fixture: ComponentFixture<ProductDetailsComponent>;

  const mockProduct: Product = {
    id: 1,
    name: 'Test Product',
    description: 'Description for testing',
    price: 100,
    imageUrl: 'http://example.com/image.jpg'
  };

  const mockProductService = {
    getProductById: jasmine.createSpy('getProductById').and.returnValue(mockProduct)
  };

  const mockActivatedRoute = {
    snapshot: {
      params: {
        id: '1'
      }
    }
  };

  const mockRouter = {
    navigate: jasmine.createSpy('navigate')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailsComponent],
      providers: [
        { provide: ProductService, useValue: mockProductService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch product on init with correct ID', () => {
    expect(component.id).toBe(1);
    expect(component.product).toEqual(mockProduct);
    expect(mockProductService.getProductById).toHaveBeenCalledWith(1);
  });

  it('should navigate to product update page on update()', () => {
    component.update(1);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/product-update', 1]);
  });
});

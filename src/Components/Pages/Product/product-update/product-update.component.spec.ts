import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductUpdateComponent } from './product-update.component';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../../Services/product/product.service';
import { Product } from '../../../../Models/Product/Product.model';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

describe('ProductUpdateComponent', () => {
  let component: ProductUpdateComponent;
  let fixture: ComponentFixture<ProductUpdateComponent>;

  const mockProduct: Product = {
    id: 1,
    name: 'Test Product',
    description: 'Test Description',
    price: 99.99,
    imageUrl: 'http://example.com/image.jpg'
  };

  const mockProductService = {
    getProductById: jasmine.createSpy('getProductById').and.returnValue(mockProduct),
    update: jasmine.createSpy('update'),
    deleteProduct: jasmine.createSpy('deleteProduct')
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
      imports: [
        ProductUpdateComponent,
        FormsModule,
        RouterTestingModule
      ],
      providers: [
        { provide: ProductService, useValue: mockProductService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should get product by id on init', () => {
    expect(component.id).toBe(1);
    expect(component.product).toEqual(mockProduct);
    expect(mockProductService.getProductById).toHaveBeenCalledWith(1);
  });

  it('should update the product and navigate to product list', () => {
    component.update();
    expect(mockProductService.update).toHaveBeenCalledWith(mockProduct);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/product-list']);
  });

  it('should delete the product and navigate to product list', () => {
    component.delete(1);
    expect(mockProductService.deleteProduct).toHaveBeenCalledWith(1);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/product-list']);
  });
});

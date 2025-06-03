import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';
import { RouterTestingModule } from '@angular/router/testing';
import { UserLoginComponent } from '../../Pages/User/user-login/user-login.component';


describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        NavbarComponent, // standalone component
        RouterTestingModule, // simule les routerLink sans erreurs
        UserLoginComponent // nécessaire si tu l'appelles directement dans le template
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  //Test minimal obligatoire
  it('should create the navbar component', () => {
    expect(component).toBeTruthy();
  });

  // Test pour vérifier les liens
  it('should render Home and Products links', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll('a');

    expect(links.length).toBeGreaterThanOrEqual(2);
    expect(links[0].textContent).toContain('Home');
    expect(links[1].textContent).toContain('Products');
  });
});

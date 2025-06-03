import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';


// commencer par enumerer les fonctions et leurs comportements attendus
// Ensuite, créer des tests unitaires pour chaque fonction
// Enfin, vérifier que les tests passent et que le composant fonctionne comme prévu


describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

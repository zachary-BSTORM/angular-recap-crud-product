import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { provideRouter } from '@angular/router';
import { NavbarComponent } from '../Components/Shared/navbar/navbar.component';

// Début du bloc de test pour le composant racine de l'application
describe('AppComponent', () => {

  // Avant chaque test, configure un environnement de test propre
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // On importe ici les composants nécessaires au test : AppComponent et NavbarComponent
      // Cela permet de les compiler dans le contexte du test
      imports: [AppComponent, NavbarComponent],

      // Fournit la configuration de routage via la méthode moderne `provideRouter`
      // Cela remplace l'ancien RouterTestingModule déprécié
      providers: [provideRouter(routes)]
    }).compileComponents(); // Compile les composants et leur template
  });

  // Cas de test : vérifie que le composant AppComponent est correctement créé
  it('should create the app', () => {
    // Crée une instance du composant AppComponent dans le test
    const fixture = TestBed.createComponent(AppComponent);

    // Accède à l'instance du composant
    const app = fixture.componentInstance;

    // Vérifie que le composant a bien été instancié (différent de null ou undefined)
    expect(app).toBeTruthy();
  });

});


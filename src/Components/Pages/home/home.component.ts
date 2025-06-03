import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

addition(nb1 : number, nb2 : number) : number {
    return nb1 + nb2;
}

}

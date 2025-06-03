import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserLoginComponent } from "../../Pages/User/user-login/user-login.component";

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    UserLoginComponent
],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

}

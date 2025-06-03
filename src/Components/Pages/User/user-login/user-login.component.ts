import { Component } from '@angular/core';
import { UserService } from '../../../../Services/user/user.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-login',
  imports: [
    FormsModule
  ],
  templateUrl: './user-login.component.html',
  styleUrl: './user-login.component.css'
})
export class UserLoginComponent {

  email : string = '';
  password : string = '';

  constructor(
    private userService : UserService,
    private router : Router
  ) { }

  login(){
    this.userService.login(this.email,this.password);
    this.router.navigate(['']);
  }

  logout(){
    this.userService.logout();
    this.router.navigate(['']);
  }

  register(){
    this.router.navigate(['/user-add']);
  }
}

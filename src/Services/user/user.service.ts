import { Injectable, signal } from '@angular/core';
import { User } from '../../Models/User/user.model';
import { AddUser } from '../../Models/User/addUser.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

private apiUrl = 'http://localhost:3000/users';

  isAdmin = signal(false);

  constructor(
    private http: HttpClient
  ) {
    const role = localStorage.getItem('role');
    if(role === 'admin'){
      this.isAdmin.set(true);
    }
   }

  addUser(user : AddUser){
   return this.http.post<User>(this.apiUrl, user);
  }

  login(email : string , password : string) {
    return this.http.get<User[]>(this.apiUrl).subscribe(users => {
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        localStorage.setItem('id', user.id);
        localStorage.setItem('role', user.role);
        this.isAdmin.set(user.role === 'admin');
      } else {
        console.error('Invalid email or password');
      }
    });
  }

  logout() {
    this.isAdmin.set(false);
    localStorage.removeItem('id');
    localStorage.removeItem('role');
  }

  getUserById(id:string){
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  updateUser(userUpdate : User){
    return this.http.put<User>(`${this.apiUrl}/${userUpdate.id}`, userUpdate);
  }
}
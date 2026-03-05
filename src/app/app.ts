import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { User } from './services/user';
import { BookService } from './services/book';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ RouterOutlet,RouterLink,NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(public userService : User,public bookService : BookService,private router: Router) {}

  user:any
  isLoggedIn(){
   return !!localStorage.getItem('user');
  }
  ngOnInit(){
    this.user = JSON.parse(localStorage.getItem('user') || '{}');
    this.userService.loggedUser.set(this.user);
  }
  handleLogOut(){
    this.userService.isLoggedIn.set(false);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.setItem('isLoggedIn',JSON.stringify(false));
    this.router.navigate(['login']);
  }
}

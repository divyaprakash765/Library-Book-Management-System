import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../../services/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(
    private userService: User,
    private router: Router,
  ) {}
  loginHandler(form: NgForm) {
    const result: boolean = this.userService.login(form.value);
    if (result) {
      alert('Welcome to Library Management App');
      this.userService.isLoggedIn.set(true);
      this.router.navigate(['']);
    } else {
      alert('Invalid email or password');
    }
  }
}

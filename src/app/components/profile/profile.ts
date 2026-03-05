import { Component } from '@angular/core';
import { User } from '../../services/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
      constructor(public userService : User) {}
      isModalActive = false;
      user:any = JSON.parse(localStorage.getItem('user') || '{}');
      openModal(){
        this.isModalActive = true;
      }
      closeModal(){
        this.isModalActive = false;
      }
      updatedUser = {
        name : this.user.name,
        Interest : this.user.Interest,
        role : this.user.role
      }
      handleUpdate(){
        localStorage.setItem('user',JSON.stringify(this.updatedUser));
        this.user = JSON.parse(localStorage.getItem('user') || '{}');
        this.userService.loggedUser.set(this.user);
        this.closeModal();
      }
}

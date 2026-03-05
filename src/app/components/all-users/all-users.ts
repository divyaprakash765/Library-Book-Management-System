import { Component } from '@angular/core';
import { User } from '../../services/user';
import { NgClass } from "../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-all-users',
  standalone: true,
  imports: [],
  templateUrl: './all-users.html',
  styleUrl: './all-users.css',
})
export class AllUsers {
      constructor(private userService : User) {}
      users:any = [];
      ngOnInit(){
        this.users = this.userService.users;
        console.log(this.users);
      }
}

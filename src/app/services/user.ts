import { Injectable, signal } from '@angular/core';
import { email } from '@angular/forms/signals';

@Injectable({
  providedIn: 'root',
})
export class User {
  users = [
    {email : "abc@gmail.com", password : "12345678", name : "ab",role:"Admin", Interest : "Fictional Book"},
    {email : "def@gmail.com", password : "12345678", name : "de",role : "Borrower", Interest : "Anime Book"},
    {email : "ghi@gmail.com", password : "87654321", name : "gh",role : "Borrower", Interest : "Self-Improvement Book"},
    {email : "jkl@gmail.com", password : "87654321", name : "jk",role : "Borrower", Interest : "Comic Book"},
    {email : "mno@gmail.com", password : "87654321", name : "mn",role:"Admin", Interest : "Fictional Book"},
    {email : "pqr@gmail.com", password : "87654321", name : "pq",role : "Borrower", Interest : "Anime Book"},
    {email : "stu@gmail.com", password : "87654321", name : "st",role:"Admin", Interest : "Self-Improvement Book"},
    {email : "vwx@gmail.com", password : "87654321", name : "vw",role : "Borrower", Interest : "Comic Book"},
    {email : "yza@gmail.com", password : "87654321", name : "yz",role:"Admin", Interest : "Comic Book"},
    {email : "bcd@gmail.com", password : "87654321", name : "bc",role : "Borrower", Interest : "Religious Book"},
    {email : "efg@gmail.com", password : "12345678", name : "ef",role : "Borrower", Interest : "Anime Book"},
    {email : "hij@gmail.com", password : "12345678", name : "hi",role:"Admin", Interest : "Self-Improvement Book"},
    {email : "klm@gmail.com", password : "87654321", name : "kl",role:"Admin", Interest : "Fictional Book"},
  ]
  isLoggedIn = signal(false);
  loggedUser = signal<any>(null);

login(credentials: any): boolean {
  const foundUser = this.users.find(u => 
    u.email === credentials.email && 
    u.password === credentials.password
  );

  if (foundUser) {
    console.log('Login Successful!', foundUser);
    this.isLoggedIn.set(true);
    localStorage.setItem('user',JSON.stringify({name : foundUser.name, email: foundUser.email, role : foundUser.role, Interest : foundUser.Interest}));
    localStorage.setItem('isLoggedIn',JSON.stringify(true));
    localStorage.setItem('token', JSON.stringify("Bearer dummy jwt token"));
    this.loggedUser.set(JSON.parse(localStorage.getItem('user') || '{}'));
    return true;
  } else {
    console.error('Invalid email or password');
    return false;
  }
}

  // updateUser(email: string, name: string, Interest: string): void {
  //   for(const user of this.users){
  //     if(user.email === email){
  //       user.name = name;
  //       user.Interest = Interest;
  //     }
  //   }
  // }

}

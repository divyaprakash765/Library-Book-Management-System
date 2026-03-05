import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Books } from './components/books/books';
import { AllUsers } from './components/all-users/all-users';
import { Profile } from './components/profile/profile';
import { authGuard } from './guards/auth-guard';
import { noAuthGuard } from './guards/no-auth-guard';

export const routes: Routes = [
    {
        path : "",
        component : Home
    },
    {
        path : "login",
        component : Login,
        canActivate : [noAuthGuard]
    },
    {
        path : "books",
        component : Books,
        canActivate: [authGuard]
    },
    {
        path : "users",
        component : AllUsers,
        canActivate: [authGuard]
    },
    {
        path : "profile",
        component : Profile,
        canActivate: [authGuard]
    }
];

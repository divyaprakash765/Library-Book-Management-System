import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const noAuthGuard: CanActivateFn = (route, state) => {
   const router = inject(Router);

  const isLoggedIn = JSON.parse(localStorage.getItem('isLoggedIn') || 'false');
   if (!isLoggedIn) {
    return true;
  } else {
    router.navigate(['profile']);
    return false;
  }
};

import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {
  const token = localStorage.getItem('token');
  const router = inject(Router);

  if (!token) {
    router.navigate(['/']);
    return false;
  }

  const payload = JSON.parse(atob(token.split('.')[1]));

  if (payload.role === 'admin') {
    return true;
  } else {
    alert('Access denied: Admins only');
    router.navigate(['/user-dashboard']);
    return false;
  }
};

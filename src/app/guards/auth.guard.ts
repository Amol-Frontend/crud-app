import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  console.log("Auth Guard");

  const authSvc = inject(AuthService);
  const router = inject(Router);


  if (authSvc.isLoggedIn()) {
    return true;
  } else {
    router.navigate(['/login'], {queryParams : {returnUrl : state.url}});
    return false;
  }

};

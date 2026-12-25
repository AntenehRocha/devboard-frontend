import { CanActivateFn } from '@angular/router';
import {Router} from '@angular/router';
import {authClient} from '../auth-client';
import {inject} from '@angular/core';

export const authGuard: CanActivateFn = async (route, state) => {
  const router = inject(Router);

  const {data, error} = await authClient.getSession();

  if(error || !data) {
    return router.createUrlTree(['/login']);
  }
  return true;
};

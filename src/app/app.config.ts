import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor';
// import { AuthInterceptor } from './auth.interceptor';


//  {provide:HTTP_INTERCEPTORS,useClass:AuthInterceptor,multi:true}

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes) , provideHttpClient(
    withInterceptors([
      authInterceptor
    ])
  ),

   
  ]
};

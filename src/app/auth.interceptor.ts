import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log("Request Intercepted::"+req);

  if (!req.url.includes("login")) {
    const token = "Token-12345";
    req = req.clone({ "headers": req.headers.set("auth-token", token) })

  }


  return next(req).pipe(catchError((errorResponse: HttpErrorResponse)=> {

    if (errorResponse.error instanceof ErrorEvent) {
      console.log("Clinent Side Error")
    } else {
      console.log("Server Side Error");
    }

    var errorMessage = "We are unable to process Your request Please try after some time!";

    if (errorResponse.status == 401) {
      return throwError("Invalid credentials, Please check your login Id and password.")
    }

    if (errorResponse.status == 500) {
      return throwError("Something went wrong Please try again later.");
    }

    return throwError(errorMessage);
  }));
};

// @Injectable()
// export class AuthInterceptor implements HttpInterceptor {
  
//   intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
//     console.log("Request Intercepted"+req);
//    throw new Error('Method not implemented.');
//   }

// }
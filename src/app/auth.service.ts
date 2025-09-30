import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {


  isValidUser : boolean = false;
  constructor() { }


  setIsLoggenIn(){
    this.isValidUser = true ;
  }

  isLoggedIn(){
    return this.isValidUser;
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  constructor(private httpClient:HttpClient) { }

  getDataFromServer(){
   return this.httpClient.get("https://jsonplaceholder.typicode.com/posts");
  }
}

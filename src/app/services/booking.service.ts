import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  constructor(private httpClient:HttpClient) { }

  baseUrl:string = "http://localhost:3000/";

  httpHeaders = new HttpHeaders({
    'content-type':'application/json'
  })

  getDataFromServer(endPoint:string){
    console.log("getDataFromServer");
    var url = this.baseUrl + endPoint;
    return this.httpClient.get(url,{headers:this.httpHeaders}).pipe(catchError(this.handleHttpError))
  }



  postDataToServer(endPoint:string,data:any){
     var url = this.baseUrl + endPoint;
    return this.httpClient.post(url,data,{headers:this.httpHeaders}).pipe(catchError(this.handleHttpError));
  }

  putDataToServer(endPoint:string,data:any){
      var url = this.baseUrl + endPoint;
      return this.httpClient.put(url,data , {headers: this.httpHeaders}).pipe(catchError(this.handleHttpError));
  }

  deleteDataFromServer(endPoint:string){
    var url = this.baseUrl + endPoint;
    return this.httpClient.delete(url,{headers : this.httpHeaders}).pipe(catchError(this.handleHttpError));

  }

  handleHttpError(errorResponse: HttpErrorResponse) {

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
  }
}

import { Component } from '@angular/core';
import { BookingService } from '../services/booking.service';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [NgFor,RouterLink,DatePipe,NgIf],
  templateUrl: './booking-list.component.html',
  styleUrl: './booking-list.component.css'
})
export class BookingListComponent {


  bookingList : Booking[]  = [];

  constructor(private bookingService:BookingService){

  }

  ngOnInit(){
    this.bookingService.getDataFromServer("bookings").subscribe({
      next: (resp: any) => {
        if (resp && resp.length > 0) {
          this.bookingList = resp;
        }
      },

      error: (error: any) => {
         alert(error);
      }
    })
  }


  deleteBooking(id:string|number,index:number){
   var isConfirm  = confirm("Are you sure , do you want to delete ?");
    if(isConfirm){

      var endPoint = "bookings/"+id;
      this.bookingService.deleteDataFromServer(endPoint).subscribe({
        next : (resp:any)=>{
         this.bookingList.splice(index,1);
        },

        error : (error:any)=>{

        }
      })
    }
  }
}


interface Booking {
  id : number | string ,
  customerName : string,
  source : string,
  destination : string,
  travelDate : string,
  travelClass : string
}
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Booking, Option } from '../create-booking/create-booking.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookingService } from '../services/booking.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-edit-booking',
  standalone: true,
  imports: [FormsModule,RouterLink,NgFor],
  templateUrl: './edit-booking.component.html',
  styleUrl: './edit-booking.component.css'
})
export class EditBookingComponent {
bookingObj = new Booking();

bookingId:string | null = null;


 sourceList: Option[] = [
    { value: "", viewValue: "Select" },
    { value: "Mumbai", viewValue: "Mumbai" },
    { value: "Delhi", viewValue: "Delhi" },
    { value: "Goa", viewValue: "Goa" },
    { value: "Banglore", viewValue: "Banglore" },
    { value: "Chennai", viewValue: "Chennai" },
    { value: "Pune", viewValue: "Pune" }
  ]

  destinationList: Option[] = [
     { value: "", viewValue: "Select" },
    { value: "Mumbai", viewValue: "Mumbai" },
    { value: "Delhi", viewValue: "Delhi" },
    { value: "Goa", viewValue: "Goa" },
    { value: "Banglore", viewValue: "Banglore" },
    { value: "Chennai", viewValue: "Chennai" },
     { value: "Pune", viewValue: "Pune" }
  ]

  travelClass : string[] = ["Economy", "Business", "First Class"];

constructor(private activatedRoute : ActivatedRoute,private bookingService:BookingService){
 this.bookingId =  this.activatedRoute.snapshot.paramMap.get('id');
}

ngOnInit(){

  var endPoint = "bookings/"+this.bookingId;
  this.bookingService.getDataFromServer(endPoint).subscribe({
    next : (resp:any)=>{ 
         if(resp){
          this.bookingObj = {...resp};
         }
    },

    error : (error:any)=>{

    }
  })

}

updateBooking(form:NgForm){

   if(form.valid){
    // var req = {
    //   "customerName":this.bookingObj.customerName,
    //   "source" : this.bookingObj.source,
    //   "destination" : this.bookingObj.destination,
    //   "travelDate" : this.bookingObj.travelDate
    // }
 //var endPoint = "bookings?id="+this.bookingId;
  var endPoint = "bookings/"+this.bookingId;

    this.bookingService.putDataToServer(endPoint,this.bookingObj).subscribe({

      next : (resp:any)=>{
        alert("Booking Update Successfully!")
      }
    })
   }

}

}

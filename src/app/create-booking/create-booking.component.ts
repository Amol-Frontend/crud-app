import { Component, ViewChild } from '@angular/core';
import { Form, FormBuilder, FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BookingService } from '../services/booking.service';
import { NgFor } from '@angular/common';
import { IDeactivate } from '../guards/can-exit.guard';

@Component({
  selector: 'app-create-booking',
  standalone: true,
  imports: [FormsModule,RouterLink,NgFor],
  templateUrl: './create-booking.component.html',
  styleUrl: './create-booking.component.css'
})
export class CreateBookingComponent implements IDeactivate{

  @ViewChild('createBookingForm') form!:NgForm;

  bookingObj = new Booking();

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

    travelClasses : string[] = ["Economy", "Business", "First Class"];


  constructor(private bookingService:BookingService){

  }


  ngOnInit(){
    console.log("bookingObj",this.bookingObj);
  }


  createBooking(form: NgForm) {
    console.log("bookingObj", this.bookingObj);

    if (form.valid) {
      this.bookingService.postDataToServer('bookings',this.bookingObj).subscribe({
        next : (resp:any) => {
           if(resp){
            alert("Booking Created Successfully");
           }
        },

        error : (error:any)=>{
          console.log(error);
          alert(error);
        }
      })
    }

  }


  canExit(): boolean {
    console.log("formStatus", this.form.dirty);
    if (this.form.dirty) {
      var isConfirm = confirm("you have some unsaved changes do you want to continue ?");
      return isConfirm;
    }
    return true
  }

}

export class Booking {
//  id: string = '';
  customerName: string = '';
  source: string = '';
  destination: string = '';
  travelDate: string = '' ;
  travelClass:string = '';
}

export interface Option {
  value:string;
  viewValue:string;
}



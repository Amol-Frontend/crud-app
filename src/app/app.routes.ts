import { Routes } from '@angular/router';
import { BookingListComponent } from './booking-list/booking-list.component';
import { CreateBookingComponent } from './create-booking/create-booking.component';
import { EditBookingComponent } from './edit-booking/edit-booking.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './guards/auth.guard';
import { canExitGuard } from './guards/can-exit.guard';

export const routes: Routes = [
    { path : 'booking-list', component : BookingListComponent},
    { path : 'create-booking' , component : CreateBookingComponent, canDeactivate:[canExitGuard] ,canActivate:[authGuard]},
    { path : 'edit-booking/:id', component:EditBookingComponent},
    { path : 'login' , component : LoginComponent},
    { path : '' , redirectTo : '/booking-list' , pathMatch:'full'},
];

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PostListComponent } from './post-list/post-list.component';
import { BookingListComponent } from './booking-list/booking-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,PostListComponent,BookingListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'crud-app2';

  constructor(){


  }

  ngOnInit(){
    console.log("Inside App Component");
  }
}

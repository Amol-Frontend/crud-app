import { Component } from '@angular/core';
import { HttpService } from '../services/http.service';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.css'
})
export class PostListComponent {

  postList:any = [];
  constructor(private http:HttpService){

  }


  ngOnInit(){
    console.log("Line1");
    this.http.getDataFromServer().subscribe({
      next : (resp:any)=> {
         console.log("Line2");
         console.log("resp::",resp);
         this.postList = resp;
      this.postList = this.postList.splice(0,10);
    console.log("postLine",this.postList);
      },

      error : (resp:any) =>{

      }

    })
    console.log("Line3");
  }
  
}

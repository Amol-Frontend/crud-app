import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {


  returnUrl : string | null = null ;
  constructor(private authService:AuthService,private activateRoute:ActivatedRoute,private router:Router){
    this.returnUrl = this.activateRoute.snapshot.queryParamMap.get('returnUrl');
    console.log('returnUrl',this.returnUrl);
  }

  login(){
    this.authService.setIsLoggenIn();
    this.router.navigate([this.returnUrl])
  }


}
